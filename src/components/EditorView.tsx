import { useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { RangeSetBuilder } from '@codemirror/state';
import {
  Decoration,
  EditorView as CodeMirrorView,
  ViewPlugin,
  type DecorationSet,
  type ViewUpdate,
} from '@codemirror/view';
import { ChevronRight } from 'lucide-react';
import FileTypeIcon from './FileTypeIcon';
import type { AppTheme } from '../types';

interface EditorViewProps {
  path: string;
  value: string;
  theme: AppTheme;
  onChange: (path: string, value: string) => void;
}

function buildIndentGuides(view: CodeMirrorView): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>();
  for (const { from, to } of view.visibleRanges) {
    let position = from;
    while (position <= to) {
      const line = view.state.doc.lineAt(position);
      const leading = line.text.match(/^[ \t]*/)?.[0] ?? '';
      const levels = Math.floor(leading.replace(/\t/g, '    ').length / 4);
      if (levels > 0) {
        builder.add(
          line.from,
          line.from,
          Decoration.line({ attributes: { style: `--indent-guides:${levels}` } }),
        );
      }
      position = line.to + 1;
    }
  }
  return builder.finish();
}

const indentGuides = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;

    constructor(view: CodeMirrorView) {
      this.decorations = buildIndentGuides(view);
    }

    update(update: ViewUpdate) {
      if (update.docChanged || update.viewportChanged) {
        this.decorations = buildIndentGuides(update.view);
      }
    }
  },
  { decorations: (plugin) => plugin.decorations },
);

const MINIMAP_TOKEN_PATTERN =
  /(#.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:def|import|from|return|if|elif|else|for|while|in|not|and|or|True|False|None|class|try|except|with|as|lambda)\b|\b\d+\b)/g;

function Minimap({ value }: { value: string }) {
  const lines = useMemo(
    () =>
      value
        .split('\n')
        .slice(0, 280)
        .map((line) =>
          line.split(MINIMAP_TOKEN_PATTERN).map((token, index) => {
            if (!token) return null;
            let className = 'minimap-token';
            if (token.startsWith('#')) className += ' comment';
            else if (token.startsWith('"') || token.startsWith("'")) className += ' string';
            else if (/^\d+$/.test(token)) className += ' number';
            else if (MINIMAP_TOKEN_PATTERN.test(token)) className += ' keyword';
            MINIMAP_TOKEN_PATTERN.lastIndex = 0;
            return (
              <span className={className} key={index}>
                {token}
              </span>
            );
          }),
        ),
    [value],
  );

  return (
    <div className="editor-minimap" aria-hidden="true">
      {lines.map((line, index) => (
        <div className="minimap-line" key={index}>
          {line.length > 0 ? line : '\u00a0'}
        </div>
      ))}
    </div>
  );
}

export default function EditorView({ path, value, theme, onChange }: EditorViewProps) {
  const parts = path.split('/');
  return (
    <div className="editor-pane">
      <div className="editor-breadcrumb">
        <div className="editor-breadcrumb-path">
          {parts.map((part, index) => (
            <span className="breadcrumb-piece" key={`${part}-${index}`}>
              {index > 0 && <ChevronRight size={12} />}
              {index === parts.length - 1 && <FileTypeIcon name={part} size={13} />}
              <span className={index === parts.length - 1 ? 'current' : ''}>{part}</span>
            </span>
          ))}
          <span className="breadcrumb-more">…</span>
        </div>
      </div>
      <div className="editor-cm">
        <CodeMirror
          value={value}
          height="100%"
          theme={theme === 'harvard' ? 'light' : oneDark}
          extensions={[...(path.endsWith('.py') ? [python()] : []), indentGuides]}
          onChange={(nextValue) => onChange(path, nextValue)}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            highlightActiveLine: true,
            highlightActiveLineGutter: true,
            autocompletion: true,
            bracketMatching: true,
            closeBrackets: true,
            indentOnInput: true,
            tabSize: 4,
          }}
          className="code-mirror"
        />
        <Minimap value={value} />
      </div>
    </div>
  );
}
