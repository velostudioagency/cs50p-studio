import { useState, type DragEvent } from 'react';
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
  onReorder: (sourceId: string, targetId: string, side: 'before' | 'after') => void;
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
  onReorder,
  onRun,
  onTogglePanel,
}: TabsBarProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{ id: string; side: 'before' | 'after' } | null>(null);

  const handleDragStart = (event: DragEvent<HTMLDivElement>, tabId: string) => {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', tabId);
    setDraggingId(tabId);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>, tabId: string) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    const rect = event.currentTarget.getBoundingClientRect();
    const side = event.clientX < rect.left + rect.width / 2 ? 'before' : 'after';
    setDropTarget((previous) =>
      previous?.id === tabId && previous.side === side ? previous : { id: tabId, side },
    );
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>, tabId: string) => {
    event.preventDefault();
    const sourceId = event.dataTransfer.getData('text/plain') || draggingId;
    const side = dropTarget?.id === tabId ? dropTarget.side : 'before';
    if (sourceId && sourceId !== tabId) onReorder(sourceId, tabId, side);
    setDraggingId(null);
    setDropTarget(null);
  };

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
              draggable
              className={`tab ${active ? 'active' : ''} kind-${tab.kind} ${
                draggingId === tab.id ? 'dragging' : ''
              } ${
                dropTarget?.id === tab.id && draggingId !== tab.id
                  ? dropTarget.side === 'before'
                    ? 'drop-before'
                    : 'drop-after'
                  : ''
              }`}
              onDragStart={(event) => handleDragStart(event, tab.id)}
              onDragOver={(event) => handleDragOver(event, tab.id)}
              onDrop={(event) => handleDrop(event, tab.id)}
              onDragEnd={() => {
                setDraggingId(null);
                setDropTarget(null);
              }}
              onAuxClick={(event) => {
                if (event.button === 1) {
                  event.preventDefault();
                  onClose(tab.id);
                }
              }}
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
