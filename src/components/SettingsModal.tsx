import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle,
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
import type { AppTheme } from '../types';

interface SettingsModalProps {
  open: boolean;
  theme: AppTheme;
  onSetTheme: (theme: AppTheme) => void;
  currentFile: string | null;
  completedLessons: number;
  totalLessons: number;
  solvedProblems: number;
  totalProblems: number;
  onClose: () => void;
  onResetCurrentFile: () => void;
  onResetWorkspace: () => void;
  onResetProgress: () => void;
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
  onClose,
  onResetCurrentFile,
  onResetWorkspace,
  onResetProgress,
}: SettingsModalProps) {
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (open) setNotice(null);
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
              <FileCode size={15} /> Workspace files
            </h3>
            <p>
              Your edits are stored only in this browser. Resetting restores the original starter files; resetting
              all files also clears solved problem badges.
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
            <p>Clears completed lessons, quiz answers, solved badges, and test results. Your code files stay untouched.</p>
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
          <span className="modal-footnote">Everything stays on this computer.</span>
          <button className="primary-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
