import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BookOpen, Code, FileCode, ListChecks, X } from 'lucide-react';
import TitleBar from './components/TitleBar';
import ActivityBar from './components/ActivityBar';
import Sidebar from './components/Sidebar';
import TabsBar, { resolveTitle as resolveTabTitle } from './components/TabsBar';
import LessonView from './components/LessonView';
import ProblemView from './components/ProblemView';
import EditorView from './components/EditorView';
import Terminal, { type TerminalHandle } from './components/Terminal';
import StatusBar from './components/StatusBar';
import CommandPalette, { type PaletteCommand } from './components/CommandPalette';
import QuickOpen, { type QuickOpenFile } from './components/QuickOpen';
import SettingsModal from './components/SettingsModal';
import { LESSONS, getLesson } from './data/course';
import { PROBLEMS, getProblem } from './data/problems';
import { WEEKS, getWeekById, weekForFile, weekLabel } from './data/curriculum';
import { buildInitialFiles, getStarter, DEFAULT_RUN_PATH, STARTERS } from './data/workspace';
import type { ActivityView, AppTheme, GradeResult, GradeState, SyncInfo, Tab } from './types';

const STORAGE_KEY = 'cs50p-studio-v1';
const SYNC_CODE_KEY = 'cs50p-studio-sync-code';
const CODE_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

interface PersistedState {
  files?: Record<string, string>;
  completedLessons?: string[];
  solvedProblems?: string[];
  quizAnswers?: Record<string, number>;
  theme?: AppTheme;
  tabs?: Tab[];
  activeTabId?: string | null;
  splitTabId?: string | null;
  selectedWeekId?: string;
  activity?: ActivityView;
  sidebarOpen?: boolean;
  panelOpen?: boolean;
}

interface ProgressRecord {
  code: string;
  data: PersistedState;
  createdAt: string;
  updatedAt: string;
}

function loadPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as PersistedState;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadSyncCode(): string | null {
  try {
    return normalizeCodeInput(localStorage.getItem(SYNC_CODE_KEY) ?? '');
  } catch {
    return null;
  }
}

function storeSyncCode(code: string | null): void {
  try {
    if (code) localStorage.setItem(SYNC_CODE_KEY, code);
    else localStorage.removeItem(SYNC_CODE_KEY);
  } catch {
    // Storage can be unavailable in private or restricted browsers.
  }
}

function normalizeCodeInput(raw: string): string | null {
  const code = raw.toUpperCase().replace(/[^0-9A-Z]/g, '');
  if (code.length !== 12) return null;
  if ([...code].some((character) => !CODE_ALPHABET.includes(character))) return null;
  return code;
}

async function readProgress(code?: string | null): Promise<ProgressRecord | null> {
  const response = await fetch(code ? `/api/progress/${encodeURIComponent(code)}` : '/api/progress');
  if (response.status === 404 || response.status === 204) return null;
  if (!response.ok) throw new Error(`Progress lookup failed (${response.status}).`);
  return (await response.json()) as ProgressRecord;
}

async function createProgress(snapshot: PersistedState): Promise<ProgressRecord> {
  const response = await fetch('/api/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: snapshot }),
  });
  if (!response.ok) throw new Error(`Progress creation failed (${response.status}).`);
  return (await response.json()) as ProgressRecord;
}

async function putProgress(code: string, snapshot: PersistedState): Promise<ProgressRecord> {
  const response = await fetch(`/api/progress/${encodeURIComponent(code)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: snapshot }),
  });
  if (!response.ok) throw new Error(`Progress save failed (${response.status}).`);
  return (await response.json()) as ProgressRecord;
}

function isNarrowScreen(): boolean {
  return typeof window !== 'undefined' && window.innerWidth < 980;
}

const WELCOME_TAB: Tab = { id: 'lesson:welcome', kind: 'lesson', lessonId: 'welcome' };

function normalizeSavedTabs(raw: unknown): Tab[] | null {
  if (!Array.isArray(raw)) return null;
  const tabs: Tab[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Record<string, unknown>;
    let tab: Tab | null = null;
    if (candidate.kind === 'lesson' && typeof candidate.lessonId === 'string') {
      if (getLesson(candidate.lessonId)) {
        tab = { id: `lesson:${candidate.lessonId}`, kind: 'lesson', lessonId: candidate.lessonId };
      }
    } else if (candidate.kind === 'problem' && typeof candidate.problemId === 'string') {
      if (getProblem(candidate.problemId)) {
        tab = { id: `problem:${candidate.problemId}`, kind: 'problem', problemId: candidate.problemId };
      }
    } else if (candidate.kind === 'file' && typeof candidate.path === 'string') {
      tab = { id: `file:${candidate.path}`, kind: 'file', path: candidate.path };
    }
    if (tab && !seen.has(tab.id)) {
      seen.add(tab.id);
      tabs.push(tab);
    }
    if (tabs.length >= 30) break;
  }
  return tabs.length > 0 ? tabs : null;
}

function normalizeActivity(value: unknown): ActivityView | null {
  return value === 'explorer' || value === 'learn' || value === 'problems' || value === 'shorts'
    ? value
    : null;
}

export default function App() {
  const [initial] = useState<PersistedState>(() => loadPersisted());

  const [files, setFiles] = useState<Record<string, string>>(() => {
    const merged: Record<string, string> = { ...buildInitialFiles() };
    if (initial.files && typeof initial.files === 'object') {
      for (const [path, content] of Object.entries(initial.files)) {
        if (typeof content === 'string') merged[path] = content;
      }
    }
    return merged;
  });
  const filesRef = useRef(files);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
    Array.isArray(initial.completedLessons)
      ? initial.completedLessons.filter((id) => LESSONS.some((lesson) => lesson.id === id))
      : [],
  );
  const [solvedProblems, setSolvedProblems] = useState<string[]>(() =>
    Array.isArray(initial.solvedProblems)
      ? initial.solvedProblems.filter((id) => PROBLEMS.some((problem) => problem.id === id))
      : [],
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() =>
    initial.quizAnswers && typeof initial.quizAnswers === 'object' ? initial.quizAnswers : {},
  );
  const [theme, setTheme] = useState<AppTheme>(() => (initial.theme === 'harvard' ? 'harvard' : 'midnight'));
  const [syncInfo, setSyncInfo] = useState<SyncInfo>(() => ({
    status: 'connecting',
    code: loadSyncCode(),
    updatedAt: null,
  }));
  const [syncReady, setSyncReady] = useState(false);

  const [tabs, setTabs] = useState<Tab[]>(() => normalizeSavedTabs(initial.tabs) ?? [WELCOME_TAB]);
  const [activeTabId, setActiveTabId] = useState<string | null>(() => {
    const savedTabs = normalizeSavedTabs(initial.tabs) ?? [WELCOME_TAB];
    return initial.activeTabId && savedTabs.some((tab) => tab.id === initial.activeTabId)
      ? initial.activeTabId
      : savedTabs[0].id;
  });
  const [splitTabId, setSplitTabId] = useState<string | null>(() =>
    typeof initial.splitTabId === 'string' ? initial.splitTabId : null,
  );
  const [activity, setActivity] = useState<ActivityView>(
    () => normalizeActivity(initial.activity) ?? 'explorer',
  );
  const [selectedWeekId, setSelectedWeekId] = useState<string>(() =>
    initial.selectedWeekId && WEEKS.some((week) => week.id === initial.selectedWeekId)
      ? initial.selectedWeekId
      : 'week0',
  );
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof initial.sidebarOpen === 'boolean' ? initial.sidebarOpen : !isNarrowScreen(),
  );
  const [panelOpen, setPanelOpen] = useState<boolean>(() =>
    typeof initial.panelOpen === 'boolean' ? initial.panelOpen : false,
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [quickOpenOpen, setQuickOpenOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [gradeState, setGradeState] = useState<GradeState>({});
  const [pythonVersion, setPythonVersion] = useState('3');

  const terminalRef = useRef<TerminalHandle>(null);
  const gradingRef = useRef<Set<string>>(new Set());
  const saveSeqRef = useRef(0);

  const applyRemoteSnapshot = useCallback((snapshot: PersistedState) => {
    const mergedFiles: Record<string, string> = { ...buildInitialFiles() };
    if (snapshot.files && typeof snapshot.files === 'object') {
      for (const [path, content] of Object.entries(snapshot.files)) {
        if (typeof content === 'string') mergedFiles[path] = content;
      }
    }
    filesRef.current = mergedFiles;
    setFiles(mergedFiles);
    setCompletedLessons(
      Array.isArray(snapshot.completedLessons)
        ? snapshot.completedLessons.filter((id) => LESSONS.some((lesson) => lesson.id === id))
        : [],
    );
    setSolvedProblems(
      Array.isArray(snapshot.solvedProblems)
        ? snapshot.solvedProblems.filter((id) => PROBLEMS.some((problem) => problem.id === id))
        : [],
    );
    setQuizAnswers(
      snapshot.quizAnswers && typeof snapshot.quizAnswers === 'object' ? snapshot.quizAnswers : {},
    );
    setTheme(snapshot.theme === 'harvard' ? 'harvard' : 'midnight');
    const savedTabs = normalizeSavedTabs(snapshot.tabs);
    if (savedTabs) {
      setTabs(savedTabs);
      setActiveTabId(
        snapshot.activeTabId && savedTabs.some((tab) => tab.id === snapshot.activeTabId)
          ? snapshot.activeTabId
          : savedTabs[0].id,
      );
      setSplitTabId(
        typeof snapshot.splitTabId === 'string' && savedTabs.some((tab) => tab.id === snapshot.splitTabId)
          ? snapshot.splitTabId
          : null,
      );
    }
    if (snapshot.selectedWeekId && WEEKS.some((week) => week.id === snapshot.selectedWeekId)) {
      setSelectedWeekId(snapshot.selectedWeekId);
    }
    const nextActivity = normalizeActivity(snapshot.activity);
    if (nextActivity) setActivity(nextActivity);
    if (typeof snapshot.sidebarOpen === 'boolean') setSidebarOpen(snapshot.sidebarOpen);
    if (typeof snapshot.panelOpen === 'boolean') setPanelOpen(snapshot.panelOpen);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          files,
          completedLessons,
          solvedProblems,
          quizAnswers,
          theme,
          tabs,
          activeTabId,
          splitTabId,
          selectedWeekId,
          activity,
          sidebarOpen,
          panelOpen,
        }),
      );
    } catch {
      // Storage can be unavailable in private or restricted browsers.
    }
  }, [
    files,
    completedLessons,
    solvedProblems,
    quizAnswers,
    theme,
    tabs,
    activeTabId,
    splitTabId,
    selectedWeekId,
    activity,
    sidebarOpen,
    panelOpen,
  ]);

  useEffect(() => {
    let active = true;
    const localSnapshot: PersistedState = {
      files: filesRef.current,
      completedLessons,
      solvedProblems,
      quizAnswers,
      theme,
      tabs,
      activeTabId,
      splitTabId,
      selectedWeekId,
      activity,
      sidebarOpen,
      panelOpen,
    };

    const bootstrap = async () => {
      const storedCode = loadSyncCode();
      try {
        let record = await readProgress(storedCode);
        if (!record && storedCode) {
          record = await putProgress(storedCode, localSnapshot);
        } else if (!record) {
          record = await createProgress(localSnapshot);
        }
        if (!active || !record) return;
        applyRemoteSnapshot(record.data);
        storeSyncCode(record.code);
        setSyncInfo({ status: 'saved', code: record.code, updatedAt: record.updatedAt });
      } catch {
        if (!active) return;
        setSyncInfo({
          status: 'local',
          code: storedCode,
          updatedAt: null,
          error: 'The progress database is unavailable. Changes are still saved in this browser.',
        });
      } finally {
        if (active) setSyncReady(true);
      }
    };

    void bootstrap();
    return () => {
      active = false;
    };
  }, [applyRemoteSnapshot]);

  useEffect(() => {
    if (!syncReady || !syncInfo.code) return;
    const code = syncInfo.code;
    const snapshot: PersistedState = {
      files,
      completedLessons,
      solvedProblems,
      quizAnswers,
      theme,
      tabs,
      activeTabId,
      splitTabId,
      selectedWeekId,
      activity,
      sidebarOpen,
      panelOpen,
    };
    setSyncInfo((previous) =>
      previous.status === 'saving' ? previous : { ...previous, status: 'saving', error: undefined },
    );
    const token = ++saveSeqRef.current;
    const timer = window.setTimeout(() => {
      putProgress(code, snapshot)
        .then((record) => {
          if (saveSeqRef.current !== token) return;
          setSyncInfo({ status: 'saved', code, updatedAt: record.updatedAt });
        })
        .catch(() => {
          if (saveSeqRef.current !== token) return;
          setSyncInfo((previous) => ({
            ...previous,
            status: 'error',
            error: 'Could not save to the database. It will retry on your next change.',
          }));
        });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [
    files,
    completedLessons,
    solvedProblems,
    quizAnswers,
    theme,
    tabs,
    activeTabId,
    splitTabId,
    selectedWeekId,
    activity,
    sidebarOpen,
    panelOpen,
    syncReady,
    syncInfo.code,
  ]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { python?: string } | null) => {
        if (!cancelled && data && typeof data.python === 'string') {
          setPythonVersion(data.python.replace(/^Python\s+/i, ''));
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? null;
  const splitTab = splitTabId ? tabs.find((tab) => tab.id === splitTabId) ?? null : null;
  const activeLesson = activeTab?.kind === 'lesson' ? getLesson(activeTab.lessonId) : undefined;
  const activeProblem = activeTab?.kind === 'problem' ? getProblem(activeTab.problemId) : undefined;
  const activeFileTab = activeTab?.kind === 'file' ? activeTab : null;

  const runnablePath =
    activeFileTab && activeFileTab.path.endsWith('.py')
      ? activeFileTab.path
      : activeProblem?.entry ?? activeLesson?.practice?.file ?? DEFAULT_RUN_PATH;
  const runnableLabel = runnablePath.split('/').pop() ?? runnablePath;
  const activeWeek = getWeekById(selectedWeekId);
  const activeWeekLabel = weekLabel(activeWeek);

  useEffect(() => {
    if (splitTabId && !tabs.some((tab) => tab.id === splitTabId)) {
      setSplitTabId(null);
    }
  }, [tabs, splitTabId]);

  useEffect(() => {
    if (!activeTab) return;
    let week: string | null = null;
    if (activeTab.kind === 'lesson') week = getLesson(activeTab.lessonId)?.week ?? null;
    else if (activeTab.kind === 'problem') week = getProblem(activeTab.problemId)?.week ?? null;
    else week = weekForFile(activeTab.path);
    if (week && WEEKS.some((item) => item.week === week)) {
      setSelectedWeekId(`week${week}`);
    }
  }, [activeTab]);

  const closeSidebarOnMobile = () => {
    if (isNarrowScreen()) setSidebarOpen(false);
  };

  const openLesson = useCallback((lessonId: string) => {
    if (!getLesson(lessonId)) return;
    const tab: Tab = { id: `lesson:${lessonId}`, kind: 'lesson', lessonId };
    setTabs((previous) => (previous.some((item) => item.id === tab.id) ? previous : [...previous, tab]));
    setActiveTabId(tab.id);
    closeSidebarOnMobile();
  }, []);

  const openProblem = useCallback((problemId: string) => {
    if (!getProblem(problemId)) return;
    const tab: Tab = { id: `problem:${problemId}`, kind: 'problem', problemId };
    setTabs((previous) => (previous.some((item) => item.id === tab.id) ? previous : [...previous, tab]));
    setActiveTabId(tab.id);
    closeSidebarOnMobile();
  }, []);

  const openFile = useCallback((path: string, starter?: string) => {
    setFiles((previous) => {
      if (previous[path] !== undefined) return previous;
      const next = { ...previous, [path]: starter ?? getStarter(path) };
      filesRef.current = next;
      return next;
    });
    const tab: Tab = { id: `file:${path}`, kind: 'file', path };
    setTabs((previous) => (previous.some((item) => item.id === tab.id) ? previous : [...previous, tab]));
    setActiveTabId(tab.id);
    closeSidebarOnMobile();
  }, []);

  const closeTab = useCallback(
    (id: string) => {
      const index = tabs.findIndex((tab) => tab.id === id);
      if (index === -1) return;
      const nextTabs = tabs.filter((tab) => tab.id !== id);
      setTabs(nextTabs);
      if (activeTabId === id) {
        setActiveTabId(nextTabs.length > 0 ? nextTabs[Math.min(index, nextTabs.length - 1)].id : null);
      }
      setSplitTabId((current) => (current === id ? null : current));
    },
    [tabs, activeTabId],
  );

  const closeOtherTabs = useCallback(
    (id: string) => {
      const tab = tabs.find((item) => item.id === id);
      if (!tab) return;
      setTabs([tab]);
      setActiveTabId(id);
      setSplitTabId((current) => (current === id ? current : null));
    },
    [tabs],
  );

  const closeTabsToRight = useCallback(
    (id: string) => {
      const index = tabs.findIndex((tab) => tab.id === id);
      if (index === -1) return;
      const nextTabs = tabs.slice(0, index + 1);
      setTabs(nextTabs);
      if (!nextTabs.some((tab) => tab.id === activeTabId)) setActiveTabId(id);
      setSplitTabId((current) =>
        current && nextTabs.some((tab) => tab.id === current) ? current : null,
      );
    },
    [tabs, activeTabId],
  );

  const closeAllTabs = useCallback(() => {
    setTabs([]);
    setActiveTabId(null);
    setSplitTabId(null);
  }, []);

  const openToSide = useCallback(
    (id: string) => {
      if (tabs.some((tab) => tab.id === id)) setSplitTabId(id);
    },
    [tabs],
  );

  const closeSideEditor = useCallback(() => setSplitTabId(null), []);

  const reorderTabs = useCallback(
    (sourceId: string, targetId: string, side: 'before' | 'after') => {
      setTabs((previous) => {
        const source = previous.find((tab) => tab.id === sourceId);
        if (!source) return previous;
        const without = previous.filter((tab) => tab.id !== sourceId);
        let targetIndex = without.findIndex((tab) => tab.id === targetId);
        if (targetIndex === -1) return previous;
        if (side === 'after') targetIndex += 1;
        return [...without.slice(0, targetIndex), source, ...without.slice(targetIndex)];
      });
    },
    [],
  );

  const handleFileChange = useCallback((path: string, value: string) => {
    setFiles((previous) => {
      const next = { ...previous, [path]: value };
      filesRef.current = next;
      return next;
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setCompletedLessons((previous) =>
      previous.includes(lessonId) ? previous.filter((id) => id !== lessonId) : [...previous, lessonId],
    );
  }, []);

  const markLessonComplete = useCallback((lessonId: string) => {
    setCompletedLessons((previous) =>
      previous.includes(lessonId) ? previous : [...previous, lessonId],
    );
  }, []);

  const toggleProblemSolved = useCallback((problemId: string) => {
    setSolvedProblems((previous) =>
      previous.includes(problemId)
        ? previous.filter((id) => id !== problemId)
        : [...previous, problemId],
    );
  }, []);

  const answerQuiz = useCallback((key: string, answer: number) => {
    setQuizAnswers((previous) => ({ ...previous, [key]: answer }));
  }, []);

  const runFile = useCallback(
    (path?: string) => {
      const target = path ?? runnablePath;
      let allFiles = filesRef.current;
      if (allFiles[target] === undefined) {
        const starter = getStarter(target);
        allFiles = { ...allFiles, [target]: starter };
        filesRef.current = allFiles;
        setFiles(allFiles);
      }
      setPanelOpen(true);
      terminalRef.current?.runFile(target, allFiles);
    },
    [runnablePath],
  );

  const gradeProblem = useCallback(async (problemId: string) => {
    if (!getProblem(problemId) || gradingRef.current.has(problemId)) return;
    gradingRef.current.add(problemId);
    setGradeState((previous) => ({ ...previous, [problemId]: { status: 'running' } }));
    try {
      const response = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId, files: filesRef.current }),
      });
      const data = (await response.json()) as GradeResult & { error?: string };
      if (!response.ok) {
        throw new Error(typeof data.error === 'string' ? data.error : 'The checks could not be completed.');
      }
      setGradeState((previous) => ({ ...previous, [problemId]: { status: 'done', result: data } }));
      setSolvedProblems((previous) => {
        if (data.passed) {
          return previous.includes(problemId) ? previous : [...previous, problemId];
        }
        return previous.filter((id) => id !== problemId);
      });
    } catch (error) {
      setGradeState((previous) => ({
        ...previous,
        [problemId]: {
          status: 'error',
          error: error instanceof Error ? error.message : 'Could not run the checks.',
        },
      }));
    } finally {
      gradingRef.current.delete(problemId);
    }
  }, []);

  const runChecksFromMenu = useCallback(() => {
    if (activeProblem) void gradeProblem(activeProblem.id);
  }, [activeProblem, gradeProblem]);

  const resetCurrentFile = useCallback(() => {
    const target = runnablePath;
    if (!Object.prototype.hasOwnProperty.call(STARTERS, target)) return;
    const starter = STARTERS[target];
    setFiles((previous) => {
      const next = { ...previous, [target]: starter };
      filesRef.current = next;
      return next;
    });
    setGradeState((previous) => {
      const next = { ...previous };
      for (const problem of PROBLEMS) {
        if (problem.entry === target) delete next[problem.id];
      }
      return next;
    });
    setSolvedProblems((previous) =>
      previous.filter((id) => getProblem(id)?.entry !== target),
    );
  }, [runnablePath]);

  const resetWorkspace = useCallback(() => {
    const next = buildInitialFiles();
    filesRef.current = next;
    setFiles(next);
    setGradeState({});
    setSolvedProblems([]);
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedLessons([]);
    setSolvedProblems([]);
    setQuizAnswers({});
    setGradeState({});
  }, []);

  const connectSyncCode = useCallback(
    async (raw: string): Promise<{ ok: boolean; error?: string }> => {
      const code = normalizeCodeInput(raw);
      if (!code) return { ok: false, error: 'Enter the full 12-character recovery code.' };
      try {
        const record = await readProgress(code);
        if (!record) return { ok: false, error: 'No progress was found for that recovery code.' };
        applyRemoteSnapshot(record.data);
        storeSyncCode(record.code);
        setSyncInfo({ status: 'saved', code: record.code, updatedAt: record.updatedAt });
        setSyncReady(true);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Could not reach the progress database.' };
      }
    },
    [applyRemoteSnapshot],
  );

  const handleRunShortcut = useCallback(() => {
    runFile();
  }, [runFile]);

  const quickOpenFiles = useMemo<QuickOpenFile[]>(
    () =>
      Object.keys(files)
        .map((path) => ({ path, name: path.split('/').pop() ?? path }))
        .sort((a, b) => a.path.localeCompare(b.path)),
    [files],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const mod = event.ctrlKey || event.metaKey;
      if (mod && event.shiftKey && event.key.toLowerCase() === 'p') {
        event.preventDefault();
        setPaletteOpen(true);
      } else if (mod && event.key.toLowerCase() === 'p') {
        event.preventDefault();
        setQuickOpenOpen(true);
      } else if (mod && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        setSidebarOpen((open) => !open);
      } else if (mod && event.key === '`') {
        event.preventDefault();
        setPanelOpen((open) => !open);
      } else if (event.key === 'F5' || (mod && event.key === 'Enter')) {
        event.preventDefault();
        handleRunShortcut();
      } else if (event.key === 'Escape') {
        if (paletteOpen) setPaletteOpen(false);
        if (quickOpenOpen) setQuickOpenOpen(false);
        if (settingsOpen) setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRunShortcut, paletteOpen, quickOpenOpen, settingsOpen]);

  const handleActivitySelect = (view: ActivityView) => {
    if (view === activity && sidebarOpen) {
      setSidebarOpen(false);
      return;
    }
    setActivity(view);
    setSidebarOpen(true);
  };

  const showView = (view: ActivityView) => {
    setActivity(view);
    setSidebarOpen(true);
  };

  const commands: PaletteCommand[] = useMemo(
    () => [
      {
        id: 'cmd-run',
        label: 'Run current file',
        category: 'Run',
        hint: runnablePath,
        action: () => runFile(),
      },
      {
        id: 'cmd-terminal',
        label: 'Toggle terminal',
        category: 'View',
        hint: 'Ctrl+`',
        action: () => setPanelOpen((open) => !open),
      },
      {
        id: 'cmd-quick-open',
        label: 'Quick open file by name',
        category: 'View',
        hint: 'Ctrl+P',
        action: () => setQuickOpenOpen(true),
      },
      {
        id: 'cmd-sidebar',
        label: 'Toggle sidebar',
        category: 'View',
        hint: 'Ctrl+B',
        action: () => setSidebarOpen((open) => !open),
      },
      ...LESSONS.map<PaletteCommand>((lesson) => ({
        id: `cmd-lesson-${lesson.id}`,
        label: `Week ${lesson.week} · Lesson ${lesson.number}: ${lesson.title}`,
        category: 'Lesson',
        hint: completedLessons.includes(lesson.id) ? 'Completed' : lesson.duration,
        action: () => openLesson(lesson.id),
      })),
      ...PROBLEMS.map<PaletteCommand>((problem) => ({
        id: `cmd-problem-${problem.id}`,
        label: `Problem Set ${problem.week}: ${problem.title}`,
        category: 'Problem',
        hint: solvedProblems.includes(problem.id) ? 'Solved' : problem.difficulty,
        action: () => openProblem(problem.id),
      })),
      {
        id: 'cmd-explorer',
        label: 'Show Explorer panel',
        category: 'View',
        action: () => showView('explorer'),
      },
      {
        id: 'cmd-learn',
        label: 'Show Learn panel',
        category: 'View',
        action: () => showView('learn'),
      },
      {
        id: 'cmd-problems',
        label: 'Show Problems panel',
        category: 'View',
        action: () => showView('problems'),
      },
      {
        id: 'cmd-shorts',
        label: 'Show CS50P Shorts panel',
        category: 'View',
        action: () => showView('shorts'),
      },
      {
        id: 'cmd-theme',
        label: theme === 'harvard' ? 'Switch appearance: Midnight' : 'Switch appearance: Harvard',
        category: 'Studio',
        hint: theme === 'harvard' ? 'Dark studio' : 'Crimson & parchment',
        action: () => setTheme(theme === 'harvard' ? 'midnight' : 'harvard'),
      },
      {
        id: 'cmd-settings',
        label: 'Open settings & reset',
        category: 'Studio',
        action: () => setSettingsOpen(true),
      },
    ],
    [completedLessons, openLesson, openProblem, runFile, runnablePath, solvedProblems, theme],
  );

  const currentProblemId = activeProblem?.id ?? null;

  const renderTabContent = (tab: Tab | null): ReactNode => {
    if (!tab) {
      return (
        <div className="empty-state">
          <div className="empty-mark">
            <Code size={30} />
          </div>
          <h1>Your workspace is ready</h1>
          <p>Open a lesson, a problem, or a workspace file to start coding.</p>
          <div className="empty-actions">
            <button className="primary-btn" onClick={() => openLesson('welcome')}>
              <BookOpen size={16} /> Open Welcome lesson
            </button>
            <button className="secondary-btn" onClick={() => openProblem('indoor')}>
              <ListChecks size={16} /> Open Problem Set 0
            </button>
          </div>
          <div className="empty-tips">
            <span>
              <kbd>F5</kbd> Run current file
            </span>
            <span>
              <kbd>Ctrl+Shift+P</kbd> Command palette
            </span>
            <span>
              <kbd>Ctrl+`</kbd> Terminal
            </span>
          </div>
        </div>
      );
    }
    if (tab.kind === 'lesson') {
      const lesson = getLesson(tab.lessonId);
      if (!lesson) return null;
      return (
        <LessonView
          key={lesson.id}
          lesson={lesson}
          completed={completedLessons.includes(lesson.id)}
          quizAnswers={quizAnswers}
          onAnswer={answerQuiz}
          onMarkComplete={() => markLessonComplete(lesson.id)}
          onToggleComplete={() => toggleLessonComplete(lesson.id)}
          onOpenLesson={openLesson}
          onOpenProblem={openProblem}
          onOpenPractice={openFile}
        />
      );
    }
    if (tab.kind === 'problem') {
      const problem = getProblem(tab.problemId);
      if (!problem) return null;
      return (
        <ProblemView
          key={problem.id}
          problem={problem}
          solved={solvedProblems.includes(problem.id)}
          grade={gradeState[problem.id]}
          onGrade={() => void gradeProblem(problem.id)}
          onOpenFile={openFile}
          onOpenProblem={openProblem}
          onToggleSolved={toggleProblemSolved}
        />
      );
    }
    return (
      <EditorView
        key={tab.path}
        path={tab.path}
        value={files[tab.path] ?? ''}
        onChange={handleFileChange}
        theme={theme}
      />
    );
  };

  const content = renderTabContent(activeTab);
  const sideContent = renderTabContent(splitTab);

  return (
    <div className="app" data-theme={theme}>
      <TitleBar
        activeWeekId={selectedWeekId}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'harvard' ? 'midnight' : 'harvard'))}
        sidebarOpen={sidebarOpen}
        panelOpen={panelOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        onTogglePanel={() => setPanelOpen((open) => !open)}
        onOpenPalette={() => setPaletteOpen(true)}
        onRun={() => runFile()}
        onRunChecks={runChecksFromMenu}
        canRunChecks={Boolean(currentProblemId)}
        onOpenLesson={openLesson}
        onOpenProblem={openProblem}
        onView={showView}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <div className="shell">
        <ActivityBar
          activeView={activity}
          onSelect={handleActivitySelect}
          onSettings={() => setSettingsOpen(true)}
        />

        {sidebarOpen && (
          <>
            <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
            <Sidebar
              view={activity}
              activeTab={activeTab}
              files={files}
              selectedWeekId={selectedWeekId}
              completedLessons={completedLessons}
              solvedProblems={solvedProblems}
              onSelectWeek={setSelectedWeekId}
              onOpenLesson={openLesson}
              onOpenProblem={openProblem}
              onOpenFile={openFile}
            />
          </>
        )}

        <main className="main">
          <TabsBar
            tabs={tabs}
            activeTabId={activeTabId}
            splitTabId={splitTabId}
            runnableLabel={runnableLabel}
            panelOpen={panelOpen}
            onSelect={setActiveTabId}
            onClose={closeTab}
            onCloseOthers={closeOtherTabs}
            onCloseToRight={closeTabsToRight}
            onCloseAll={closeAllTabs}
            onOpenToSide={openToSide}
            onCloseSideEditor={closeSideEditor}
            onReorder={reorderTabs}
            onRun={() => runFile()}
            onTogglePanel={() => setPanelOpen((open) => !open)}
          />

          <div className={`content-area ${splitTab ? 'split' : ''}`}>
            <div className="editor-group main-editor">{content}</div>
            {splitTab && (
              <section className="editor-group split-editor" aria-label="Side editor">
                <div className="split-pane-header">
                  <span>Side editor</span>
                  <span className="split-pane-title">{resolveTabTitle(splitTab)}</span>
                  <button
                    className="split-pane-close"
                    onClick={closeSideEditor}
                    title="Close side editor"
                    aria-label="Close side editor"
                  >
                    <X size={13} />
                  </button>
                </div>
                <div className="split-pane-body">{sideContent}</div>
              </section>
            )}
          </div>

          <Terminal
            ref={terminalRef}
            files={files}
            currentPath={runnablePath}
            panelOpen={panelOpen}
            onHide={() => setPanelOpen(false)}
          />
        </main>
      </div>

      <StatusBar
        weekLabel={activeWeekLabel}
        solvedProblems={solvedProblems.length}
        totalProblems={PROBLEMS.length}
        pythonVersion={pythonVersion}
      />

      <CommandPalette open={paletteOpen} commands={commands} onClose={() => setPaletteOpen(false)} />
      <QuickOpen
        open={quickOpenOpen}
        files={quickOpenFiles}
        onOpen={(path) => openFile(path)}
        onClose={() => setQuickOpenOpen(false)}
      />

      <SettingsModal
        open={settingsOpen}
        currentFile={runnablePath}
        completedLessons={completedLessons.length}
        totalLessons={LESSONS.length}
        solvedProblems={solvedProblems.length}
        totalProblems={PROBLEMS.length}
        theme={theme}
        onSetTheme={setTheme}
        syncInfo={syncInfo}
        onConnectSync={connectSyncCode}
        onClose={() => setSettingsOpen(false)}
        onResetCurrentFile={resetCurrentFile}
        onResetWorkspace={resetWorkspace}
        onResetProgress={resetProgress}
      />
    </div>
  );
}
