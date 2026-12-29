import { useEffect, useRef, useState } from 'react';
import {
  Code,
  Palette,
  PanelBottom,
  PanelLeft,
  Play,
  Search,
  Settings,
} from 'lucide-react';
import type { ActivityView, AppTheme } from '../types';
import { COURSE_URL } from '../data/course';
import { getWeekById, lessonsForWeek, problemsForWeek, weekLabel } from '../data/curriculum';

interface MenuItem {
  label?: string;
  shortcut?: string;
  action?: () => void;
  disabled?: boolean;
  divider?: boolean;
}

interface TitleBarProps {
  activeWeekId: string;
  theme: AppTheme;
  onToggleTheme: () => void;
  sidebarOpen: boolean;
  panelOpen: boolean;
  onToggleSidebar: () => void;
  onTogglePanel: () => void;
  onOpenPalette: () => void;
  onRun: () => void;
  onRunChecks: () => void;
  canRunChecks: boolean;
  onOpenLesson: (id: string) => void;
  onOpenProblem: (id: string) => void;
  onView: (view: ActivityView) => void;
  onOpenSettings: () => void;
}

export default function TitleBar({
  activeWeekId,
  theme,
  onToggleTheme,
  sidebarOpen,
  panelOpen,
  onToggleSidebar,
  onTogglePanel,
  onOpenPalette,
  onRun,
  onRunChecks,
  canRunChecks,
  onOpenLesson,
  onOpenProblem,
  onView,
  onOpenSettings,
}: TitleBarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const external = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');
  const activeWeek = getWeekById(activeWeekId);
  const firstLesson = lessonsForWeek(activeWeek.week)[0];
  const firstProblem = problemsForWeek(activeWeek.week)[0];

  const menus: Record<string, MenuItem[]> = {
    File: [
      {
        label: `Open Week ${activeWeek.week} Lessons`,
        action: () => firstLesson && onOpenLesson(firstLesson.id),
        disabled: !firstLesson,
      },
      {
        label: `Open Problem Set ${activeWeek.week}`,
        action: () => firstProblem && onOpenProblem(firstProblem.id),
        disabled: !firstProblem,
      },
      { divider: true },
      { label: 'Reset Workspace Files…', action: onOpenSettings },
    ],
    Edit: [
      { label: 'Command Palette…', shortcut: 'Ctrl+Shift+P', action: onOpenPalette },
      { divider: true },
      { label: 'Studio Settings & Reset…', action: onOpenSettings },
    ],
    View: [
      { label: 'Explorer', action: () => onView('explorer') },
      { label: 'Learn', action: () => onView('learn') },
      { label: 'Problems', action: () => onView('problems') },
      { label: 'CS50P Shorts', action: () => onView('shorts') },
      { divider: true },
      { label: 'Toggle Sidebar', shortcut: 'Ctrl+B', action: onToggleSidebar },
      { label: 'Toggle Terminal', shortcut: 'Ctrl+`', action: onTogglePanel },
      { divider: true },
      {
        label: theme === 'harvard' ? 'Switch to Midnight Theme' : 'Switch to Harvard Theme',
        action: onToggleTheme,
      },
    ],
    Run: [
      { label: 'Run Current File', shortcut: 'F5', action: onRun },
      { label: 'Run Checks for Open Problem', action: onRunChecks, disabled: !canRunChecks },
    ],
    Help: [
      { label: 'CS50P Course Home', action: () => external(COURSE_URL) },
      {
        label: `Week ${activeWeek.week} Lecture Notes`,
        action: () => external(activeWeek.notesUrl),
      },
      {
        label: `Official Problem Set ${activeWeek.week}`,
        action: () => external(activeWeek.psetUrl),
      },
      { divider: true },
      { label: 'About & Settings', action: onOpenSettings },
    ],
  };

  return (
    <header className="titlebar" ref={barRef}>
      <div className="titlebar-left">
        <button
          className="icon-btn titlebar-icon"
          onClick={onToggleSidebar}
          title={`${sidebarOpen ? 'Hide' : 'Show'} sidebar (Ctrl+B)`}
          aria-label="Toggle sidebar"
        >
          <PanelLeft size={16} />
        </button>
        <div className="brand">
          <span className="brand-mark">
            {theme === 'harvard' ? (
              <span className="brand-crest">H</span>
            ) : (
              <Code size={15} strokeWidth={2.7} />
            )}
          </span>
          <span className="brand-name">
            CS50P <span>Studio</span>
          </span>
        </div>
        <nav className="menubar" aria-label="Application menu">
          {Object.entries(menus).map(([name, items]) => (
            <div className="menubar-item" key={name}>
              <button
                className={`menubar-button ${openMenu === name ? 'open' : ''}`}
                onClick={() => setOpenMenu((current) => (current === name ? null : name))}
                onMouseEnter={() => {
                  if (openMenu && openMenu !== name) setOpenMenu(name);
                }}
              >
                {name}
              </button>
              {openMenu === name && (
                <div className="menu-dropdown" role="menu">
                  {items.map((item, index) =>
                    item.divider ? (
                      <div className="menu-divider" key={`divider-${index}`} />
                    ) : (
                      <button
                        key={item.label}
                        className="menu-entry"
                        disabled={item.disabled}
                        onClick={() => {
                          setOpenMenu(null);
                          item.action?.();
                        }}
                      >
                        <span>{item.label}</span>
                        {item.shortcut && <kbd>{item.shortcut}</kbd>}
                      </button>
                    ),
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      <button className="command-center" onClick={onOpenPalette} title="Command Palette (Ctrl+Shift+P)">
        <Search size={13} />
        <span>{weekLabel(activeWeek)}</span>
        <span className="command-center-hint">Ctrl+Shift+P</span>
      </button>

      <div className="titlebar-right">
        <button
          className={`theme-toggle ${theme === 'harvard' ? 'harvard' : ''}`}
          onClick={onToggleTheme}
          title={theme === 'harvard' ? 'Switch to Midnight theme' : 'Switch to Harvard theme'}
          aria-label="Toggle Harvard theme"
        >
          <Palette size={13} />
          <span className="theme-toggle-label">{theme === 'harvard' ? 'Harvard' : 'Midnight'}</span>
        </button>
        <button className="title-run" onClick={onRun} title="Run current file (F5)">
          <Play size={14} fill="currentColor" />
          <span>Run</span>
        </button>
        <button
          className={`icon-btn titlebar-icon ${panelOpen ? 'active' : ''}`}
          onClick={onTogglePanel}
          title="Toggle terminal (Ctrl+`)"
          aria-label="Toggle terminal"
        >
          <PanelBottom size={16} />
        </button>
        <button
          className="icon-btn titlebar-icon"
          onClick={onOpenSettings}
          title="Settings"
          aria-label="Settings"
        >
          <Settings size={16} />
        </button>
      </div>
    </header>
  );
}
