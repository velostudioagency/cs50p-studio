import { BookOpen, ListChecks, PanelBottom, Play, X } from 'lucide-react';
import FileTypeIcon from './FileTypeIcon';
import type { Tab } from '../types';
import { getLesson } from '../data/course';
import { getProblem } from '../data/problems';

function resolveTitle(tab: Tab): string {
  if (tab.kind === 'lesson') {
    const lesson = getLesson(tab.lessonId);
    if (!lesson) return 'Lesson';
    return lesson.week === '0' ? lesson.shortTitle : `W${lesson.week} · ${lesson.shortTitle}`;
  }
  if (tab.kind === 'problem') return getProblem(tab.problemId)?.title ?? 'Problem';
  return tab.path.split('/').pop() ?? tab.path;
}

function resolveTooltip(tab: Tab): string {
  if (tab.kind === 'lesson') return `Lesson ${getLesson(tab.lessonId)?.number}: ${getLesson(tab.lessonId)?.title}`;
  if (tab.kind === 'problem') {
    const problem = getProblem(tab.problemId);
    return problem ? `Problem Set ${problem.week} · ${problem.title}` : 'Problem';
  }
  return tab.path;
}

interface TabsBarProps {
  tabs: Tab[];
  activeTabId: string | null;
  runnableLabel: string;
  panelOpen: boolean;
  onSelect: (id: string) => void;
  onClose: (id: string) => void;
  onRun: () => void;
  onTogglePanel: () => void;
}

export default function TabsBar({
  tabs,
  activeTabId,
  runnableLabel,
  panelOpen,
  onSelect,
  onClose,
  onRun,
  onTogglePanel,
}: TabsBarProps) {
  return (
    <div className="tabsbar">
      <div className="tabs-scroll" role="tablist">
        {tabs.map((tab) => {
          const active = tab.id === activeTabId;
          return (
            <div
              key={tab.id}
              role="tab"
              aria-selected={active}
              tabIndex={0}
              className={`tab ${active ? 'active' : ''} kind-${tab.kind}`}
              onClick={() => onSelect(tab.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelect(tab.id);
                }
              }}
              title={resolveTooltip(tab)}
            >
              {tab.kind === 'lesson' ? (
                <BookOpen size={14} className="tab-icon" />
              ) : tab.kind === 'problem' ? (
                <ListChecks size={14} className="tab-icon" />
              ) : (
                <FileTypeIcon name={tab.path} size={14} className="tab-icon" />
              )}
              <span className="tab-title">{resolveTitle(tab)}</span>
              <button
                className="tab-close"
                onClick={(event) => {
                  event.stopPropagation();
                  onClose(tab.id);
                }}
                title="Close tab"
                aria-label={`Close ${resolveTitle(tab)}`}
              >
                <X size={13} />
              </button>
            </div>
          );
        })}
      </div>
      <div className="tabs-actions">
        <button className="run-btn" onClick={onRun} title={`Run ${runnableLabel} (F5)`}>
          <Play size={12} fill="currentColor" />
          <span>Run</span>
        </button>
        <button
          className={`icon-btn tabs-icon ${panelOpen ? 'active' : ''}`}
          onClick={onTogglePanel}
          title="Toggle terminal (Ctrl+`)"
          aria-label="Toggle terminal"
        >
          <PanelBottom size={16} />
        </button>
      </div>
    </div>
  );
}
