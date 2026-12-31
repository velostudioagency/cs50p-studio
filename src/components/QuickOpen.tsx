import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import FileTypeIcon from './FileTypeIcon';

export interface QuickOpenFile {
  path: string;
  name: string;
}

interface QuickOpenProps {
  open: boolean;
  files: QuickOpenFile[];
  onOpen: (path: string) => void;
  onClose: () => void;
}

function fuzzyScore(text: string, query: string): number {
  if (!query) return 1;
  let textIndex = 0;
  let score = 0;
  let streak = 0;
  for (const character of query) {
    const found = text.indexOf(character, textIndex);
    if (found === -1) return -1;
    if (found === textIndex) {
      streak += 1;
    } else {
      streak = 1;
      score -= found - textIndex;
    }
    score += streak * 10;
    textIndex = found + 1;
  }
  return score + (text.startsWith(query) ? 50 : 0);
}

export default function QuickOpen({ open, files, onOpen, onClose }: QuickOpenProps) {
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
    if (!needle) return files;
    return files
      .map((file) => ({ file, score: fuzzyScore(file.path.toLowerCase(), needle) }))
      .filter((entry) => entry.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.file);
  }, [files, query]);

  useEffect(() => {
    setHighlighted(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${highlighted}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [highlighted, open]);

  if (!open) return null;

  const choose = (file: QuickOpenFile | undefined) => {
    if (!file) return;
    onClose();
    onOpen(file.path);
  };

  return (
    <div className="palette-overlay" onMouseDown={onClose}>
      <div
        className="palette quick-open"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-label="Quick Open"
      >
        <div className="palette-input-wrap">
          <Search size={16} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search files by name…"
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
          {filtered.length === 0 && <div className="palette-empty">No files match “{query}”.</div>}
          {filtered.map((file, index) => (
            <button
              key={file.path}
              data-index={index}
              role="option"
              aria-selected={index === highlighted}
              className={`palette-row ${index === highlighted ? 'highlighted' : ''}`}
              onMouseEnter={() => setHighlighted(index)}
              onClick={() => choose(file)}
            >
              <span className="palette-icon">
                <FileTypeIcon name={file.name} size={16} />
              </span>
              <span className="palette-row-main">
                <span className="palette-label">{file.name}</span>
                <span className="palette-category">{file.path}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="palette-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
