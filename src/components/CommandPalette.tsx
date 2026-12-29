import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ListChecks,
  Play,
  RotateCcw,
  Search,
  Settings,
  SquareTerminal,
  type LucideIcon,
} from 'lucide-react';

export interface PaletteCommand {
  id: string;
  label: string;
  category: string;
  hint?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  commands: PaletteCommand[];
  onClose: () => void;
}

const ICONS: Record<string, LucideIcon> = {
  Lesson: BookOpen,
  Problem: ListChecks,
  Run: Play,
  View: SquareTerminal,
  Studio: Settings,
  Reset: RotateCcw,
};

export default function CommandPalette({ open, commands, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setHighlighted(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) =>
      `${command.category} ${command.label} ${command.hint ?? ''}`.toLowerCase().includes(needle),
    );
  }, [commands, query]);

  useEffect(() => {
    setHighlighted(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${highlighted}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [highlighted, open]);

  if (!open) return null;

  const choose = (command: PaletteCommand | undefined) => {
    if (!command) return;
    onClose();
    command.action();
  };

  return (
    <div className="palette-overlay" onMouseDown={onClose}>
      <div className="palette" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-label="Command Palette">
        <div className="palette-input-wrap">
          <Search size={16} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type a command or search lessons, problems, and files…"
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setHighlighted((current) => Math.min(current + 1, Math.max(filtered.length - 1, 0)));
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setHighlighted((current) => Math.max(current - 1, 0));
              } else if (event.key === 'Enter') {
                event.preventDefault();
                choose(filtered[highlighted]);
              } else if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
              }
            }}
          />
          <kbd>esc</kbd>
        </div>
        <div className="palette-list" ref={listRef} role="listbox">
          {filtered.length === 0 && <div className="palette-empty">No commands match “{query}”.</div>}
          {filtered.map((command, index) => {
            const Icon = ICONS[command.category] ?? BookOpen;
            return (
              <button
                key={command.id}
                data-index={index}
                role="option"
                aria-selected={index === highlighted}
                className={`palette-row ${index === highlighted ? 'highlighted' : ''}`}
                onMouseEnter={() => setHighlighted(index)}
                onClick={() => choose(command)}
              >
                <span className="palette-icon">
                  <Icon size={16} />
                </span>
                <span className="palette-row-main">
                  <span className="palette-label">{command.label}</span>
                  <span className="palette-category">{command.category}</span>
                </span>
                {command.hint && <span className="palette-hint">{command.hint}</span>}
              </button>
            );
          })}
        </div>
        <div className="palette-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> select
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
