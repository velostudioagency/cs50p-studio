import { useEffect, useRef, useState, type DragEvent, type MouseEvent } from 'react';
import { BookOpen, Check, Columns2, ListChecks, MoreHorizontal, PanelBottom, Play, X } from 'lucide-react';
import FileTypeIcon from './FileTypeIcon';
import type { Tab } from '../types';
import { getLesson } from '../data/course';
import { getProblem } from '../data/problems';

export function resolveTitle(tab: Tab): string {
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

function TabIcon({ tab, size = 14 }: { tab: Tab; size?: number }) {
  if (tab.kind === 'lesson') return <BookOpen size={size} className="tab-icon" />;
  if (tab.kind === 'problem') return <ListChecks size={size} className="tab-icon" />;
  return <FileTypeIcon name={tab.path} size={size} className="tab-icon" />;
}

interface TabsBarProps {
  tabs: Tab[];
  activeTabId: string | null;
  splitTabId: string | null;
  runnableLabel: string;
  panelOpen: boolean;
  onSelect: (id: string) => void;
  onClose: (id: string) => void;
  onCloseOthers: (id: string) => void;
  onCloseToRight: (id: string) => void;
  onCloseAll: () => void;
  onOpenToSide: (id: string) => void;
  onCloseSideEditor: () => void;
  onReorder: (sourceId: string, targetId: string, side: 'before' | 'after') => void;
  onRun: () => void;
  onTogglePanel: () => void;
}

export default function TabsBar({
  tabs,
  activeTabId,
  splitTabId,
  runnableLabel,
  panelOpen,
  onSelect,
  onClose,
  onCloseOthers,
  onCloseToRight,
  onCloseAll,
  onOpenToSide,
  onCloseSideEditor,
  onReorder,
  onRun,
  onTogglePanel,
}: TabsBarProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{ id: string; side: 'before' | 'after' } | null>(null);
  const [contextMenu, setContextMenu] = useState<{ tabId: string; x: number; y: number } | null>(null);
  const [overflowOpen, setOverflowOpen] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<string, HTMLDivElement>());

  useEffect(() => {
    const onPointerDown = (event: globalThis.MouseEvent) => {
      if (!barRef.current?.contains(event.target as Node)) {
        setContextMenu(null);
        setOverflowOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setContextMenu(null);
        setOverflowOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const update = () => setHasOverflow(container.scrollWidth > container.clientWidth + 1);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    const content = container.firstElementChild;
    if (content) observer.observe(content);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [tabs.length]);

  useEffect(() => {
    if (!activeTabId) return;
    const node = tabRefs.current.get(activeTabId);
    node?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeTabId, tabs]);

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

  const openContextMenu = (event: MouseEvent<HTMLDivElement>, tabId: string) => {
    event.preventDefault();
    event.stopPropagation();
    setOverflowOpen(false);
    setContextMenu({
      tabId,
      x: Math.max(8, Math.min(event.clientX, window.innerWidth - 232)),
      y: Math.max(8, Math.min(event.clientY, window.innerHeight - 250)),
    });
  };

  const menuTab = contextMenu ? tabs.find((tab) => tab.id === contextMenu.tabId) ?? null : null;
  const menuIndex = contextMenu ? tabs.findIndex((tab) => tab.id === contextMenu.tabId) : -1;
  const runMenuAction = (action: () => void) => {
    setContextMenu(null);
    action();
  };

  return (
    <div className="tabsbar" ref={barRef}>
      <div className="tabs-scroll" role="tablist" ref={scrollRef}>
        {tabs.map((tab) => {
          const active = tab.id === activeTabId;
          return (
            <div
              key={tab.id}
              ref={(node) => {
                if (node) tabRefs.current.set(tab.id, node);
                else tabRefs.current.delete(tab.id);
              }}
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
              onContextMenu={(event) => openContextMenu(event, tab.id)}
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
              <TabIcon tab={tab} />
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

      {hasOverflow && (
        <div className="tab-overflow-wrap">
          <button
            className={`icon-btn tabs-icon tab-overflow-btn ${overflowOpen ? 'active' : ''}`}
            onClick={() => {
              setContextMenu(null);
              setOverflowOpen((open) => !open);
            }}
            title="Show all open tabs"
            aria-label="Show all open tabs"
            aria-expanded={overflowOpen}
          >
            <MoreHorizontal size={16} />
          </button>
          {overflowOpen && (
            <div className="menu-dropdown tab-overflow-menu" role="menu">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`menu-entry tab-overflow-entry ${tab.id === activeTabId ? 'active' : ''}`}
                  onClick={() => {
                    setOverflowOpen(false);
                    onSelect(tab.id);
                    tabRefs.current.get(tab.id)?.scrollIntoView({ block: 'nearest', inline: 'center' });
                  }}
                >
                  <span className="overflow-tab-label">
                    <TabIcon tab={tab} size={13} />
                    <span>{resolveTitle(tab)}</span>
                  </span>
                  {tab.id === activeTabId && <Check size={13} />}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="tabs-actions">
        <button
          className={`icon-btn tabs-icon split-editor-btn ${splitTabId === activeTabId && splitTabId ? 'active' : ''}`}
          onClick={() => activeTabId && onOpenToSide(activeTabId)}
          disabled={!activeTabId}
          title="Open current tab to the side"
          aria-label="Open current tab to the side"
        >
          <Columns2 size={16} />
        </button>
        <button className="run-btn" onClick={onRun} title={`Run ${runnableLabel} (F5)`}>
          <Play size={12} fill="currentColor" />
          <span>Run</span>
        </button>
        <button
          className={`icon-btn tabs-icon ${panelOpen ? 'active' : ''}`}
          onClick={onTogglePanel}
          title="Toggle terminal (Ctrl+\`)"
          aria-label="Toggle terminal"
        >
          <PanelBottom size={16} />
        </button>
      </div>

      {contextMenu && menuTab && (
        <div
          className="menu-dropdown tab-context-menu"
          role="menu"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button className="menu-entry" onClick={() => runMenuAction(() => onClose(menuTab.id))}>
            <span>Close</span>
          </button>
          <button
            className="menu-entry"
            disabled={tabs.length <= 1}
            onClick={() => runMenuAction(() => onCloseOthers(menuTab.id))}
          >
            <span>Close Others</span>
          </button>
          <button
            className="menu-entry"
            disabled={menuIndex === tabs.length - 1}
            onClick={() => runMenuAction(() => onCloseToRight(menuTab.id))}
          >
            <span>Close to the Right</span>
          </button>
          <button className="menu-entry" onClick={() => runMenuAction(onCloseAll)}>
            <span>Close All</span>
          </button>
          <div className="menu-divider" />
          <button className="menu-entry" onClick={() => runMenuAction(() => onOpenToSide(menuTab.id))}>
            <span>Open to the Side</span>
          </button>
          <button
            className="menu-entry"
            disabled={!splitTabId}
            onClick={() => runMenuAction(onCloseSideEditor)}
          >
            <span>Close Side Editor</span>
          </button>
        </div>
      )}
    </div>
  );
}
