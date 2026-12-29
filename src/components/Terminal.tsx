import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { Loader, Square, SquareTerminal, Trash2, X } from 'lucide-react';

export interface TerminalHandle {
  runFile: (path: string, files: Record<string, string>) => void;
}

interface TerminalProps {
  files: Record<string, string>;
  currentPath: string;
  panelOpen: boolean;
  onHide: () => void;
}

type Stream = 'command' | 'stdout' | 'stderr' | 'system' | 'stdin';

interface Segment {
  id: number;
  stream: Stream;
  text: string;
}

const HELP = `CS50P Studio terminal
  python <file>   run a Python file from the workspace
  ls              list workspace files
  clear           clear the terminal
  help            show this message

While a program is running, type into the prompt and press Enter to send
that line to the program's input() call. Click EOF to send end-of-input
(like Ctrl+D) for programs that read until end-of-file. Use Stop to end a run.
`;

const Terminal = forwardRef<TerminalHandle, TerminalProps>(function Terminal(
  { files, currentPath, panelOpen, onHide },
  ref,
) {
  const [segments, setSegments] = useState<Segment[]>([
    {
      id: 0,
      stream: 'system',
      text: `CS50P Studio Terminal\nRun a file with the Run button or type: python week0/examples/hello.py\n\n`,
    },
  ]);
  const [value, setValue] = useState('');
  const [running, setRunning] = useState(false);
  const [runningPath, setRunningPath] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const segId = useRef(1);
  const wsRef = useRef<WebSocket | null>(null);
  const pendingRunRef = useRef<{ path: string; files: Record<string, string> } | null>(null);
  const hasRunRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const runningRef = useRef(false);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  const pushSegment = useCallback((stream: Stream, text: string) => {
    setSegments((previous) => {
      const last = previous[previous.length - 1];
      if (last && last.stream === stream && (stream === 'stdout' || stream === 'stderr')) {
        return [...previous.slice(0, -1), { ...last, text: last.text + text }];
      }
      return [...previous, { id: segId.current++, stream, text }];
    });
  }, []);

  const sendRun = useCallback(
    (ws: WebSocket, path: string, fileMap: Record<string, string>) => {
      const prefix = hasRunRef.current ? '\n' : '';
      hasRunRef.current = true;
      pushSegment('command', `${prefix}$ python ${path}\n`);
      setRunning(true);
      setRunningPath(path);
      ws.send(JSON.stringify({ type: 'run', entry: path, files: fileMap }));
      window.setTimeout(() => inputRef.current?.focus(), 40);
    },
    [pushSegment],
  );

  const connect = useCallback(() => {
    if (
      wsRef.current &&
      (wsRef.current.readyState === WebSocket.CONNECTING || wsRef.current.readyState === WebSocket.OPEN)
    ) {
      return;
    }
    const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
    const ws = new WebSocket(`${protocol}://${window.location.host}/ws`);
    wsRef.current = ws;
    setConnecting(true);

    ws.onopen = () => {
      setConnected(true);
      setConnecting(false);
      const pending = pendingRunRef.current;
      pendingRunRef.current = null;
      if (pending) sendRun(ws, pending.path, pending.files);
    };

    ws.onmessage = (event) => {
      let message: { type?: string; stream?: string; data?: string; code?: number | null; stopped?: boolean };
      try {
        message = JSON.parse(String(event.data));
      } catch {
        return;
      }
      if (message.type === 'output') {
        pushSegment(message.stream === 'stderr' ? 'stderr' : 'stdout', message.data ?? '');
      } else if (message.type === 'exit') {
        setRunning(false);
        setRunningPath(null);
        const detail =
          message.code === null || message.code === undefined
            ? message.stopped
              ? 'stopped'
              : 'no exit code'
            : `code ${message.code}`;
        pushSegment('system', `\n[process exited with ${detail}]\n`);
      }
    };

    ws.onclose = () => {
      setConnected(false);
      setConnecting(false);
      setRunning(false);
      setRunningPath(null);
      wsRef.current = null;
    };

    ws.onerror = () => {
      setConnecting(false);
    };
  }, [pushSegment, sendRun]);

  useEffect(() => {
    connect();
    return () => {
      wsRef.current?.close();
      wsRef.current = null;
    };
  }, [connect]);

  const runFile = useCallback(
    (path: string, fileMap: Record<string, string>) => {
      const ws = wsRef.current;
      if (ws && ws.readyState === WebSocket.OPEN) {
        sendRun(ws, path, fileMap);
        return;
      }
      pendingRunRef.current = { path, files: fileMap };
      connect();
    },
    [connect, sendRun],
  );

  useImperativeHandle(ref, () => ({ runFile }), [runFile]);

  useEffect(() => {
    if (panelOpen && outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [segments, panelOpen, running]);

  const stop = () => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'stop' }));
    }
  };

  const sendEof = () => {
    if (!runningRef.current) return;
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'eof' }));
      pushSegment('stdin', '<EOF>\n');
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  };

  const clear = () => {
    setSegments([]);
    hasRunRef.current = false;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const raw = value;
    setValue('');

    if (runningRef.current) {
      const ws = wsRef.current;
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'input', data: `${raw}\n` }));
        pushSegment('stdin', `${raw}\n`);
      }
      return;
    }

    const command = raw.trim();
    if (!command) return;

    if (command === 'clear') {
      clear();
      return;
    }

    if (command === 'help') {
      pushSegment('command', `$ ${command}\n`);
      pushSegment('system', HELP);
      return;
    }

    if (command === 'ls') {
      pushSegment('command', `$ ${command}\n`);
      pushSegment('system', `${Object.keys(files).sort().join('\n')}\n`);
      return;
    }

    const pythonMatch = command.match(/^(?:python3?|py)(?:\s+-3)?\s+(.+)$/);
    if (pythonMatch) {
      let target = pythonMatch[1].trim().replace(/^['"]|['"]$/g, '');
      if (target.startsWith('./')) target = target.slice(2);
      if (!files[target] && !target.includes('/')) {
        const directory = currentPath.includes('/')
          ? currentPath.slice(0, currentPath.lastIndexOf('/'))
          : '';
        const relative = directory ? `${directory}/${target}` : target;
        if (files[relative]) target = relative;
        else if (files[`week0/${target}`]) target = `week0/${target}`;
      }
      if (files[target]) {
        runFile(target, files);
        return;
      }
      pushSegment('command', `$ ${command}\n`);
      pushSegment('stderr', `python: can't open file '${target}': No such file in this workspace\n`);
      return;
    }

    pushSegment('command', `$ ${command}\n`);
    pushSegment(
      'stderr',
      `command not found: ${command.split(' ')[0]}. Try "python <file>", "ls", "clear", or "help".\n`,
    );
  };

  const focusInput = () => {
    if (!window.getSelection()?.toString()) inputRef.current?.focus();
  };

  const statusText = running ? null : connected ? 'Python ready' : connecting ? 'Connecting…' : 'Offline';

  return (
    <section className={`panel ${panelOpen ? 'open' : 'collapsed'}`} aria-label="Terminal">
      <div className="panel-header">
        <div className="panel-tabs">
          <span className="panel-tab active">
            <SquareTerminal size={13} />
            TERMINAL
          </span>
          {running && runningPath && (
            <span className="terminal-process">
              <Loader size={12} className="spin" />
              python {runningPath}
            </span>
          )}
        </div>
        <div className="panel-actions">
          <span className={`terminal-status ${connected ? 'online' : ''}`}>
            <span className="status-dot" />
            {statusText}
          </span>
          {running && (
            <button className="panel-btn" onClick={stop} title="Stop running program">
              <Square size={12} fill="currentColor" />
              Stop
            </button>
          )}
          <button className="icon-btn panel-icon" onClick={clear} title="Clear terminal" aria-label="Clear terminal">
            <Trash2 size={14} />
          </button>
          <button className="icon-btn panel-icon" onClick={onHide} title="Hide terminal" aria-label="Hide terminal">
            <X size={15} />
          </button>
        </div>
      </div>

      <div className="terminal-body" ref={outputRef} onClick={focusInput}>
        <div className="terminal-output">
          {segments.map((segment) => (
            <span key={segment.id} className={`term-seg term-${segment.stream}`}>
              {segment.text}
            </span>
          ))}
          {running && <span className="term-cursor" aria-hidden="true" />}
        </div>
      </div>

      <form className={`terminal-input-row ${running ? 'running' : ''}`} onSubmit={submit}>
        <span className="terminal-prompt">{running ? '›' : '$'}</span>
        {running && <span className="stdin-label">stdin</span>}
        <input
          ref={inputRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={
            running
              ? 'Type input for your program and press Enter'
              : 'Type a command: python week0/examples/hello.py'
          }
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label={running ? 'Program input' : 'Terminal command'}
        />
        {running && (
          <button
            type="button"
            className="terminal-eof"
            onClick={sendEof}
            title="Send end-of-input (EOF), like Ctrl+D"
          >
            EOF
          </button>
        )}
        <button type="submit" className="terminal-enter" title="Send (Enter)">
          ↵
        </button>
      </form>
    </section>
  );
});

export default Terminal;
