export type ActivityView = 'explorer' | 'learn' | 'problems' | 'shorts';

export type AppTheme = 'midnight' | 'harvard';

export type Tab =
  | { id: string; kind: 'lesson'; lessonId: string }
  | { id: string; kind: 'problem'; problemId: string }
  | { id: string; kind: 'file'; path: string };

export interface GradeCheck {
  id: string;
  name: string;
  kind: 'cli' | 'function';
  passed: boolean;
  input?: string;
  expected?: string | number | boolean;
  actual?: string | number | boolean | null;
  error?: string;
}

export interface GradeResult {
  problemId: string;
  passed: boolean;
  checks: GradeCheck[];
}

export interface GradeEntry {
  status: 'idle' | 'running' | 'done' | 'error';
  result?: GradeResult;
  error?: string;
}

export type GradeState = Record<string, GradeEntry>;

export type SyncStatus = 'connecting' | 'saved' | 'saving' | 'error' | 'local';

export interface SyncInfo {
  status: SyncStatus;
  code: string | null;
  updatedAt: string | null;
  error?: string;
}
