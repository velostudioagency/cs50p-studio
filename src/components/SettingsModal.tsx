import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle,
  Copy,
  Database,
  ExternalLink,
  FileCode,
  Info,
  Keyboard,
  Palette,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { COURSE_URL } from '../data/course';
import type { AppTheme, SyncInfo } from '../types';

interface SettingsModalProps {
  open: boolean;
  theme: AppTheme;
  onSetTheme: (theme: AppTheme) => void;
  currentFile: string | null;
  completedLessons: number;
  totalLessons: number;
  solvedProblems: number;
  totalProblems: number;
  syncInfo: SyncInfo;
  onConnectSync: (code: string) => Promise<{ ok: boolean; error?: string }>;
  onClose: () => void;
  onResetCurrentFile: () => void;
  onResetWorkspace: () => void;
  onResetProgress: () => void;
}

const SYNC_LABELS: Record<SyncInfo['status'], string> = {
  connecting: 'Connecting to database…',
  saved: 'Saved to database',
  saving: 'Saving…',
  error: 'Save failed',
  local: 'Browser storage only',
};

function formatSyncCode(code: string): string {
  return code.replace(/(.{4})/g, '$1-').replace(/-$/, '');
}

const SHORTCUTS: Array<{ keys: string; action: string }> = [
  { keys: 'F5', action: 'Run the current Python file' },
  { keys: 'Ctrl + Shift + P', action: 'Open the command palette' },
  { keys: 'Ctrl + `', action: 'Show or hide the terminal' },
  { keys: 'Ctrl + B', action: 'Show or hide the sidebar' },
  { keys: 'Enter', action: 'Send a line to a running program' },
];

export default function SettingsModal({
  open,
  theme,
  onSetTheme,
  currentFile,
  completedLessons,
  totalLessons,
  solvedProblems,
  totalProblems,
  syncInfo,
  onConnectSync,
  onClose,
  onResetCurrentFile,
  onResetWorkspace,
  onResetProgress,
}: SettingsModalProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setNotice(null);
      setCodeInput('');
      setCopied(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const confirmThen = (message: string, action: () => void, done: string) => {
    if (window.confirm(message)) {
      action();
      setNotice(done);
    }
  };

  const handleCopy = async () => {
    if (!syncInfo.code) return;
    try {
      await navigator.clipboard.writeText(formatSyncCode(syncInfo.code));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setNotice('Could not copy the code. Select it and copy it manually.');
    }
  };

  const handleConnect = async () => {
    setConnecting(true);
    const result = await onConnectSync(codeInput);
    setConnecting(false);
    if (result.ok) {
      setCodeInput('');
      setNotice('Progress loaded from that recovery code.');
    } else {
      setNotice(result.error ?? 'Could not load that recovery code.');
    }
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-label="Studio settings">
        <div className="modal-header">
          <div>
            <div className="eyebrow">CS50P STUDIO</div>
            <h2>Settings & workspace</h2>
          </div>
          <button className="icon-btn modal-close" onClick={onClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="settings-stats">
            <div className="stat-card">
              <BookOpen size={17} />
              <div>
                <strong>
                  {completedLessons}/{totalLessons}
                </strong>
                <span>Lessons completed</span>
              </div>
            </div>
            <div className="stat-card">
              <CheckCircle size={17} />
              <div>
                <strong>
                  {solvedProblems}/{totalProblems}
                </strong>
                <span>Problems solved</span>
              </div>
            </div>
          </div>

          {notice && <div className="settings-notice">{notice}</div>}

          <section className="settings-section">
            <h3>
              <Palette size={15} /> Appearance
            </h3>
            <p>Choose the look of the studio. Your theme preference is saved with your progress.</p>
            <div className="theme-cards" role="radiogroup" aria-label="Theme">
              <button
                role="radio"
                aria-checked={theme === 'midnight'}
                className={`theme-card ${theme === 'midnight' ? 'active' : ''}`}
                onClick={() => onSetTheme('midnight')}
              >
                <span className="theme-preview midnight">
                  <span className="preview-side" />
                  <span className="preview-main">
                    <span className="preview-line" />
                    <span className="preview-line short" />
                  </span>
                </span>
                <span className="theme-card-text">
                  <strong>Midnight</strong>
                  <span>Classic VS Code dark</span>
                </span>
              </button>
              <button
                role="radio"
                aria-checked={theme === 'harvard'}
                className={`theme-card ${theme === 'harvard' ? 'active' : ''}`}
                onClick={() => onSetTheme('harvard')}
              >
                <span className="theme-preview harvard">
                  <span className="preview-side" />
                  <span className="preview-main">
                    <span className="preview-line" />
                    <span className="preview-line short" />
                  </span>
                </span>
                <span className="theme-card-text">
                  <strong>Harvard</strong>
                  <span>Crimson, gold &amp; parchment</span>
                </span>
              </button>
            </div>
          </section>

          <section className="settings-section">
            <h3>
              <Database size={15} /> Progress database
            </h3>
            <p>
              Your files, completed lessons, quiz answers, and theme are saved to this studio&apos;s SQLite
              database. Keep your recovery code safe: it restores your progress after clearing browser data
              or switching to another browser.
            </p>
            <div className="sync-card">
              <div className="sync-status-row">
                <span className={`sync-status sync-${syncInfo.status}`}>
                  <span className="sync-dot" /> {SYNC_LABELS[syncInfo.status]}
                </span>
                {syncInfo.updatedAt && (
                  <span className="sync-updated">
                    Updated {new Date(syncInfo.updatedAt).toLocaleTimeString()}
                  </span>
                )}
              </div>
              {syncInfo.code ? (
                <div className="sync-code-row">
                  <div>
                    <span className="sync-code-label">Recovery code</span>
                    <code className="sync-code">{formatSyncCode(syncInfo.code)}</code>
                  </div>
                  <button className="secondary-btn" onClick={() => void handleCopy()}>
                    {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              ) : (
                <p className="sync-offline">Not connected to the progress database yet.</p>
              )}
              {syncInfo.error && <div className="sync-error">{syncInfo.error}</div>}
            </div>
            <div className="sync-connect">
              <label htmlFor="sync-code-input">Load progress from another browser</label>
              <div className="sync-connect-row">
                <input
                  id="sync-code-input"
                  value={codeInput}
                  onChange={(event) => setCodeInput(event.target.value)}
                  placeholder="XXXX-XXXX-XXXX"
                  maxLength={16}
                  autoComplete="off"
                  spellCheck={false}
                />
                <button
                  className="secondary-btn"
                  disabled={connecting || !codeInput.trim()}
                  onClick={() => void handleConnect()}
                >
                  {connecting ? 'Loading…' : 'Load progress'}
                </button>
              </div>
            </div>
          </section>

          <section className="settings-section">
            <h3>
              <FileCode size={15} /> Workspace files
            </h3>
            <p>
              Your edits are saved to the studio database and cached in this browser. Resetting restores the
              original starter files; resetting all files also clears solved problem badges.
            </p>
            <div className="settings-actions">
              {currentFile && (
                <button
                  className="secondary-btn"
                  onClick={() =>
                    confirmThen(
                      `Reset ${currentFile} to its original starter code? Your current edits to this file will be lost.`,
                      onResetCurrentFile,
                      `${currentFile} was restored to its starter code.`,
                    )
                  }
                >
                  <RotateCcw size={14} /> Reset {currentFile.split('/').pop()}
                </button>
              )}
              <button
                className="secondary-btn"
                onClick={() =>
                  confirmThen(
                    'Reset every workspace file to its original starter code? All of your code edits will be lost.',
                    onResetWorkspace,
                    'All workspace files were restored.',
                  )
                }
              >
                <RotateCcw size={14} /> Reset all files
              </button>
            </div>
          </section>

          <section className="settings-section">
            <h3>
              <Trash2 size={15} /> Learning progress
            </h3>
            <p>
              Clears completed lessons, quiz answers, solved badges, and test results from this browser and the
              database. Your code files stay untouched.
            </p>
            <div className="settings-actions">
              <button
                className="danger-btn"
                onClick={() =>
                  confirmThen(
                    'Reset all learning progress? Completed lessons, quiz answers, and solved problem badges will be cleared.',
                    onResetProgress,
                    'Learning progress was reset.',
                  )
                }
              >
                <Trash2 size={14} /> Reset progress
              </button>
            </div>
          </section>

          <section className="settings-section">
            <h3>
              <Keyboard size={15} /> Keyboard shortcuts
            </h3>
            <div className="shortcut-grid">
              {SHORTCUTS.map((shortcut) => (
                <div className="shortcut-row" key={shortcut.keys}>
                  <span>{shortcut.action}</span>
                  <kbd>{shortcut.keys}</kbd>
                </div>
              ))}
            </div>
          </section>

          <section className="settings-section about-section">
            <h3>
              <Info size={15} /> About this studio
            </h3>
            <p>
              CS50P Studio is an unofficial, local practice workspace for{' '}
              <a href={COURSE_URL} target="_blank" rel="noreferrer">
                CS50’s Introduction to Programming with Python <ExternalLink size={11} />
              </a>
              . Lessons and local checks for all ten weeks are written for this app; the course, lectures,
              and official problem sets belong to CS50. This studio is not affiliated with or endorsed by
              Harvard University.
            </p>
            <p>
              Built-in checks are practice help, not official grading. Submit through <code>submit50</code> on
              cs50.dev for CS50 credit.
            </p>
          </section>
        </div>

        <div className="modal-footer">
          <span className="modal-footnote">Progress is saved to your studio database.</span>
          <button className="primary-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
