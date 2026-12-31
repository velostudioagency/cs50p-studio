import express, { type Request, type Response } from 'express';
import { createServer } from 'node:http';
import { spawn, spawnSync, type ChildProcessWithoutNullStreams } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import { PROBLEMS, type ProblemCheck } from '../src/data/problems';
import {
  DB_PATH,
  createProgress,
  getProgress,
  normalizeRecoveryCode,
  sanitizeSnapshot,
  saveProgress,
} from './db';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const devMode = process.argv.includes('--dev');
const PORT = Number(process.env.PORT ?? (devMode ? 8787 : 4173));
const HOST = process.env.HOST ?? '127.0.0.1';
const RUN_TIMEOUT_MS = 30_000;
const CLI_TIMEOUT_MS = 6_000;

interface PythonInfo {
  cmd: string;
  baseArgs: string[];
  version: string;
}

function detectPython(): PythonInfo {
  const candidates: Array<{ cmd: string; baseArgs: string[] }> = process.env.PYTHON
    ? [{ cmd: process.env.PYTHON, baseArgs: [] }]
    : process.platform === 'win32'
      ? [
          { cmd: 'python', baseArgs: [] },
          { cmd: 'py', baseArgs: ['-3'] },
        ]
      : [
          { cmd: 'python3', baseArgs: [] },
          { cmd: 'python', baseArgs: [] },
        ];

  for (const candidate of candidates) {
    const result = spawnSync(candidate.cmd, [...candidate.baseArgs, '--version'], {
      encoding: 'utf8',
    });
    if (result.status === 0) {
      return {
        ...candidate,
        version: `${result.stdout || result.stderr}`.trim(),
      };
    }
  }

  return {
    cmd: process.platform === 'win32' ? 'python' : 'python3',
    baseArgs: [],
    version: 'Python 3',
  };
}

const python = detectPython();

const ANSI_PATTERN = /\u001b\[[0-9;?]*[ -/]*[@-~]/g;

function stripAnsi(text: string): string {
  return text.replace(ANSI_PATTERN, '');
}

function childEnv(): NodeJS.ProcessEnv {
  return {
    ...process.env,
    PYTHONIOENCODING: 'utf-8',
    PYTHONUNBUFFERED: '1',
    PYTHON_COLORS: '0',
    NO_COLOR: '1',
    TERM: 'dumb',
  };
}

function sanitizeRelativePath(input: string): string | null {
  if (typeof input !== 'string') return null;
  const forward = input.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!forward || forward.split('/').some((part) => part === '..' || part === '')) return null;
  return forward;
}

function prepareSandbox(files: Record<string, string>): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'cs50p-studio-'));
  if (files && typeof files === 'object') {
    for (const [rawPath, content] of Object.entries(files)) {
      if (typeof content !== 'string') continue;
      const rel = sanitizeRelativePath(rawPath);
      if (!rel) continue;
      const dest = path.resolve(root, rel);
      if (!dest.startsWith(path.resolve(root))) continue;
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, content, 'utf8');
    }
  }
  return root;
}

function cleanup(root: string): void {
  setTimeout(() => {
    try {
      fs.rmSync(root, { recursive: true, force: true });
    } catch {
      // Temporary directory is best-effort cleanup.
    }
  }, 150);
}

interface CliResult {
  stdout: string;
  stderr: string;
  code: number | null;
  timedOut: boolean;
}

// Grading feeds stdin through a pipe. Python's input() would echo its prompt into
// stdout in that mode, so the runner supplies an input() that reads without the
// prompt. The student's prompt text is still accepted, just not treated as output.
const CLI_RUNNER = String.raw`import builtins, runpy, sys

def _input(prompt=""):
    line = sys.stdin.readline()
    if line == "":
        raise EOFError
    if line.endswith("\n"):
        line = line[:-1]
    if line.endswith("\r"):
        line = line[:-1]
    return line

builtins.input = _input
target = sys.argv[1]
sys.argv = [target]
runpy.run_path(target, run_name="__main__")
`;

function runCli(
  root: string,
  entry: string,
  stdin: string,
  timeoutMs = CLI_TIMEOUT_MS,
): Promise<CliResult> {
  return new Promise((resolve) => {
    const absEntry = path.resolve(root, entry);
    const runnerPath = path.join(root, '_cs50p_cli_runner.py');
    fs.writeFileSync(runnerPath, CLI_RUNNER, 'utf8');
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let settled = false;

    let child: ChildProcessWithoutNullStreams;
    try {
      child = spawn(python.cmd, [...python.baseArgs, '-u', runnerPath, absEntry], {
        cwd: path.dirname(absEntry),
        env: childEnv(),
        stdio: ['pipe', 'pipe', 'pipe'],
      });
    } catch (error) {
      resolve({ stdout, stderr: String(error), code: 1, timedOut: false });
      return;
    }

    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => {
      stdout += stripAnsi(chunk);
    });
    child.stderr.on('data', (chunk: string) => {
      stderr += stripAnsi(chunk);
    });
    child.stdin.on('error', () => {
      // The process may exit before consuming stdin; that is fine for grading.
    });

    const finish = (code: number | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ stdout, stderr, code, timedOut });
    };

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, timeoutMs);

    child.on('error', (error) => {
      stderr += String(error);
      finish(1);
    });
    child.on('close', (code) => finish(code));
    child.stdin.end(stdin);
  });
}

function normalizeOutput(value: string): string {
  return value.replace(/\r\n/g, '\n').replace(/\n+$/, '');
}

function resultId(index: number): string {
  return `check-${index}`;
}

const HARNESS = String.raw`import ast, json, sys

path, cases_json = sys.argv[1], sys.argv[2]
cases = json.loads(cases_json)
with open(path, "r", encoding="utf-8") as handle:
    source = handle.read()
tree = ast.parse(source, filename=path)
allowed = (
    ast.Import,
    ast.ImportFrom,
    ast.FunctionDef,
    ast.AsyncFunctionDef,
    ast.ClassDef,
    ast.Assign,
    ast.AnnAssign,
)
body = [node for node in tree.body if isinstance(node, allowed)]
namespace = {"__name__": "cs50p_grade"}
exec(compile(ast.Module(body=body, type_ignores=[]), path, "exec"), namespace)

results = []
for case in cases:
    name = case["fn"]
    fn = namespace.get(name)
    if not callable(fn):
        results.append({**case, "passed": False, "error": f"{name} is not defined"})
        continue
    try:
        obj = fn(*case.get("args", []))
        actual = obj
        method = case.get("method")
        if method:
            actual = getattr(obj, method)(*case.get("methodArgs", []))
        for call in case.get("calls", []):
            actual = getattr(obj, call["method"])(*call.get("args", []))
        attr = case.get("attr")
        if attr:
            actual = getattr(obj, attr)
        throws = case.get("throws")
        if throws:
            results.append({**case, "passed": False, "error": f"Expected {throws}, but no error was raised", "actual": actual})
            continue
        expected = case["expected"]
        if isinstance(expected, (int, float)) and not isinstance(expected, bool):
            passed = (
                isinstance(actual, (int, float))
                and not isinstance(actual, bool)
                and abs(float(actual) - float(expected)) < 1e-6
            )
        else:
            passed = actual == expected
        results.append({**case, "actual": actual, "passed": bool(passed)})
    except Exception as error:
        throws = case.get("throws")
        if throws and type(error).__name__ == throws:
            results.append({**case, "actual": f"raised {throws}", "passed": True})
        else:
            results.append({**case, "passed": False, "error": f"{type(error).__name__}: {error}"})

print("\n__RESULTS__" + json.dumps(results, ensure_ascii=True, default=str))
`;

type FunctionArg = string | number | boolean;

interface FunctionCaseResult {
  fn: string;
  args: FunctionArg[];
  expected?: string | number | boolean;
  actual?: unknown;
  passed: boolean;
  error?: string;
  method?: string;
  methodArgs?: FunctionArg[];
  calls?: Array<{ method: string; args: FunctionArg[] }>;
  attr?: string;
  throws?: string;
}

function runFunctionCases(
  root: string,
  entry: string,
  cases: Array<{
    fn: string;
    args: FunctionArg[];
    expected?: string | number | boolean;
    method?: string;
    methodArgs?: FunctionArg[];
    calls?: Array<{ method: string; args: FunctionArg[] }>;
    attr?: string;
    throws?: string;
  }>,
): Promise<{ results: FunctionCaseResult[]; error?: string }> {
  return new Promise((resolve) => {
    const harnessPath = path.join(root, '_cs50p_grade_harness.py');
    fs.writeFileSync(harnessPath, HARNESS, 'utf8');
    const absEntry = path.resolve(root, entry);
    const child = spawn(
      python.cmd,
      [...python.baseArgs, '-u', harnessPath, absEntry, JSON.stringify(cases)],
      { cwd: root, env: childEnv(), stdio: ['ignore', 'pipe', 'pipe'] },
    );

    let stdout = '';
    let stderr = '';
    let settled = false;
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => {
      stdout += stripAnsi(chunk);
    });
    child.stderr.on('data', (chunk: string) => {
      stderr += stripAnsi(chunk);
    });

    const finish = (error?: string) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const marker = '__RESULTS__';
      const markerIndex = stdout.lastIndexOf(marker);
      if (markerIndex === -1) {
        resolve({
          results: [],
          error:
            error ||
            stderr.trim() ||
            'Could not inspect the functions in this file. Check for syntax errors or top-level code that stops the file from loading.',
        });
        return;
      }
      try {
        const parsed = JSON.parse(stdout.slice(markerIndex + marker.length).trim()) as FunctionCaseResult[];
        resolve({ results: parsed });
      } catch {
        resolve({ results: [], error: 'Could not read the function test results.' });
      }
    };

    const timer = setTimeout(() => {
      child.kill();
      finish('Function checks timed out.');
    }, CLI_TIMEOUT_MS);

    child.on('error', (error) => finish(String(error)));
    child.on('close', () => finish());
  });
}

interface CheckResult {
  id: string;
  name: string;
  kind: 'cli' | 'function';
  passed: boolean;
  input?: string;
  expected?: string | number | boolean;
  actual?: string | number | boolean | null;
  error?: string;
}

async function gradeProblem(
  problemId: string,
  files: Record<string, string>,
): Promise<{ problemId: string; passed: boolean; checks: CheckResult[] } | { error: string }> {
  const problem = PROBLEMS.find((candidate) => candidate.id === problemId);
  if (!problem) return { error: 'Unknown problem.' };

  const root = prepareSandbox(files);
  try {
    const absEntry = path.resolve(root, problem.entry);
    if (!fs.existsSync(absEntry)) {
      return { error: `The file ${problem.entry} is missing from the workspace.` };
    }

    const results: CheckResult[] = [];
    let index = 0;

    for (const check of problem.checks as ProblemCheck[]) {
      if (check.kind === 'cli') {
        const run = await runCli(root, problem.entry, check.input);
        const actual = normalizeOutput(run.stdout);
        const expected = normalizeOutput(check.expected);
        const outputMatches =
          check.mode === 'contains'
            ? actual.includes(expected)
            : check.mode === 'regex'
              ? new RegExp(expected, 'm').test(actual)
              : actual === expected;
        const passed = !run.timedOut && run.code === 0 && outputMatches;
        let error: string | undefined;
        if (!passed) {
          if (run.timedOut) {
            error = `Timed out after ${CLI_TIMEOUT_MS / 1000} seconds. Does your program wait for more input?`;
          } else if (run.stderr.trim()) {
            error = run.stderr.trim();
          } else if (run.code !== 0) {
            error = `Process exited with code ${run.code}.`;
          }
        }
        results.push({
          id: resultId(index++),
          name: check.name,
          kind: 'cli',
          passed,
          input: check.input,
          expected,
          actual,
          error,
        });
      } else {
        const { results: functionResults, error } = await runFunctionCases(
          root,
          problem.entry,
          check.cases,
        );
        if (error) {
          results.push({
            id: resultId(index++),
            name: check.name,
            kind: 'function',
            passed: false,
            error,
          });
          continue;
        }
        for (const item of functionResults) {
          const displayArgs = item.args.map((arg) => JSON.stringify(arg)).join(', ');
          let displayName = `${item.fn}(${displayArgs})`;
          if (item.method) {
            const methodArgs = (item.methodArgs ?? []).map((arg) => JSON.stringify(arg)).join(', ');
            displayName += `.${item.method}(${methodArgs})`;
          }
          for (const call of item.calls ?? []) {
            const callArgs = (call.args ?? []).map((arg) => JSON.stringify(arg)).join(', ');
            displayName += `.${call.method}(${callArgs})`;
          }
          if (item.attr) displayName += `.${item.attr}`;
          const actual =
            typeof item.actual === 'string' ||
            typeof item.actual === 'number' ||
            typeof item.actual === 'boolean' ||
            item.actual === null
              ? item.actual
              : item.actual === undefined
                ? undefined
                : JSON.stringify(item.actual);
          results.push({
            id: resultId(index++),
            name: displayName,
            kind: 'function',
            passed: item.passed,
            expected: item.throws ? `raises ${item.throws}` : item.expected,
            actual: actual ?? null,
            error: item.error,
          });
        }
      }
    }

    return {
      problemId,
      passed: results.length > 0 && results.every((item) => item.passed),
      checks: results,
    };
  } finally {
    cleanup(root);
  }
}

const app = express();
app.use(express.json({ limit: '4mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    python: python.version,
    mode: devMode ? 'dev' : 'production',
  });
});

const SYNC_COOKIE = 'cs50p_sync';

function readCookie(req: Request, name: string): string | null {
  const header = req.headers.cookie;
  if (!header) return null;
  for (const part of header.split(';')) {
    const separator = part.indexOf('=');
    if (separator === -1) continue;
    if (part.slice(0, separator).trim() === name) {
      return decodeURIComponent(part.slice(separator + 1).trim());
    }
  }
  return null;
}

function setSyncCookie(req: Request, res: Response, code: string): void {
  const secure = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const cookie = [
    `${SYNC_COOKIE}=${encodeURIComponent(code)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=31536000',
    ...(secure ? ['Secure'] : []),
  ].join('; ');
  res.append('Set-Cookie', cookie);
}

app.get('/api/progress', (req, res) => {
  const code = normalizeRecoveryCode(readCookie(req, SYNC_COOKIE));
  const record = code ? getProgress(code) : null;
  if (!record) {
    res.status(204).end();
    return;
  }
  res.json(record);
});

app.get('/api/progress/:code', (req, res) => {
  if (!normalizeRecoveryCode(req.params.code)) {
    res.status(400).json({ error: 'That recovery code is not valid.' });
    return;
  }
  const record = getProgress(req.params.code);
  if (!record) {
    res.status(404).json({ error: 'No progress was found for that recovery code.' });
    return;
  }
  res.json(record);
});

app.post('/api/progress', (req, res) => {
  const body = req.body as { data?: unknown };
  const data = sanitizeSnapshot(body.data ?? {});
  if (!data) {
    res.status(400).json({ error: 'Progress data is invalid or too large.' });
    return;
  }
  const record = createProgress(data);
  setSyncCookie(req, res, record.code);
  res.status(201).json(record);
});

app.put('/api/progress/:code', (req, res) => {
  if (!normalizeRecoveryCode(req.params.code)) {
    res.status(400).json({ error: 'That recovery code is not valid.' });
    return;
  }
  const body = req.body as { data?: unknown };
  const data = sanitizeSnapshot(body.data ?? {});
  if (!data) {
    res.status(400).json({ error: 'Progress data is invalid or too large.' });
    return;
  }
  const record = saveProgress(req.params.code, data);
  if (!record) {
    res.status(400).json({ error: 'That recovery code is not valid.' });
    return;
  }
  setSyncCookie(req, res, record.code);
  res.json(record);
});

app.post('/api/grade', async (req, res) => {
  const body = req.body as { problemId?: unknown; files?: unknown };
  if (typeof body.problemId !== 'string') {
    res.status(400).json({ error: 'problemId is required.' });
    return;
  }
  const files =
    body.files && typeof body.files === 'object' ? (body.files as Record<string, string>) : {};
  try {
    const result = await gradeProblem(body.problemId, files);
    if ('error' in result) {
      res.status(400).json(result);
      return;
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: `Could not run the checks: ${String(error)}` });
  }
});

const distDir = path.resolve(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
}
app.use((req, res, next) => {
  if (req.method !== 'GET') {
    next();
    return;
  }
  if (req.path.startsWith('/api') || req.path.startsWith('/ws')) {
    next();
    return;
  }
  const indexPath = path.join(distDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
    return;
  }
  res
    .status(404)
    .type('text/plain')
    .send('CS50P Studio API is running. Start the UI with "npm run dev" and open http://localhost:5173.');
});

const server = createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws: WebSocket) => {
  interface ActiveRun {
    child: ChildProcessWithoutNullStreams;
    root: string;
    timer: NodeJS.Timeout;
  }
  let active: ActiveRun | null = null;

  const send = (payload: unknown) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  };

  const stopActive = (notify: boolean) => {
    if (!active) return;
    const current = active;
    active = null;
    clearTimeout(current.timer);
    try {
      current.child.kill();
    } catch {
      // Already exited.
    }
    cleanup(current.root);
    if (notify) {
      send({ type: 'exit', code: null, stopped: true });
    }
  };

  ws.on('message', (raw) => {
    let message: Record<string, unknown>;
    try {
      message = JSON.parse(raw.toString()) as Record<string, unknown>;
    } catch {
      send({ type: 'output', stream: 'stderr', data: 'Could not read the terminal request.\n' });
      return;
    }

    if (message.type === 'input') {
      if (active && typeof message.data === 'string') {
        try {
          active.child.stdin.write(message.data);
        } catch {
          // Process may have just exited.
        }
      }
      return;
    }

    if (message.type === 'stop') {
      stopActive(true);
      return;
    }

    if (message.type === 'eof') {
      if (active) {
        try {
          active.child.stdin.end();
        } catch {
          // The process may have already closed its input.
        }
      }
      return;
    }

    if (message.type !== 'run') return;

    const entryRaw = typeof message.entry === 'string' ? message.entry : '';
    const entry = sanitizeRelativePath(entryRaw);
    const files =
      message.files && typeof message.files === 'object'
        ? (message.files as Record<string, string>)
        : {};

    stopActive(false);

    if (!entry) {
      send({ type: 'output', stream: 'stderr', data: 'No runnable file was selected.\n' });
      send({ type: 'exit', code: 1 });
      return;
    }

    const root = prepareSandbox(files);
    const absEntry = path.resolve(root, entry);
    if (!fs.existsSync(absEntry) || !absEntry.startsWith(path.resolve(root))) {
      send({ type: 'output', stream: 'stderr', data: `File not found: ${entry}\n` });
      send({ type: 'exit', code: 1 });
      cleanup(root);
      return;
    }

    let child: ChildProcessWithoutNullStreams;
    try {
      child = spawn(python.cmd, [...python.baseArgs, '-u', absEntry], {
        cwd: path.dirname(absEntry),
        env: childEnv(),
        stdio: ['pipe', 'pipe', 'pipe'],
      });
    } catch (error) {
      send({ type: 'output', stream: 'stderr', data: `${String(error)}\n` });
      send({ type: 'exit', code: 1 });
      cleanup(root);
      return;
    }

    const timer = setTimeout(() => {
      if (active?.child === child) {
        send({
          type: 'output',
          stream: 'stderr',
          data: `\n[timeout] Stopped after ${RUN_TIMEOUT_MS / 1000} seconds.\n`,
        });
        stopActive(false);
        send({ type: 'exit', code: null, timedOut: true });
      }
    }, RUN_TIMEOUT_MS);

    active = { child, root, timer };
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) =>
      send({ type: 'output', stream: 'stdout', data: stripAnsi(chunk).replace(/\r\n/g, '\n') }),
    );
    child.stderr.on('data', (chunk: string) =>
      send({ type: 'output', stream: 'stderr', data: stripAnsi(chunk).replace(/\r\n/g, '\n') }),
    );
    child.stdin.on('error', () => {
      // The program may exit before all queued input is consumed.
    });
    child.on('error', (error) => {
      send({ type: 'output', stream: 'stderr', data: `${String(error)}\n` });
    });
    child.on('close', (code) => {
      if (active?.child === child) {
        clearTimeout(timer);
        active = null;
        cleanup(root);
        send({ type: 'exit', code });
      }
    });
  });

  ws.on('close', () => stopActive(false));
  ws.on('error', () => stopActive(false));
});

server.listen(PORT, HOST, () => {
  console.log(`CS50P Studio server listening on http://${HOST}:${PORT}`);
  console.log(`Python runtime: ${python.version} (${python.cmd})`);
  console.log(`Progress database: ${DB_PATH}`);
});
