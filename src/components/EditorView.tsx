import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { ChevronRight } from 'lucide-react';
import type { AppTheme } from '../types';

interface EditorViewProps {
  path: string;
  value: string;
  theme: AppTheme;
  onChange: (path: string, value: string) => void;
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
              <span className={index === parts.length - 1 ? 'current' : ''}>{part}</span>
            </span>
          ))}
        </div>
        <span className="editor-lang">{path.endsWith('.py') ? 'Python' : 'Markdown'}</span>
      </div>
      <div className="editor-cm">
        <CodeMirror
          value={value}
          height="100%"
          theme={theme === 'harvard' ? 'light' : oneDark}
          extensions={path.endsWith('.py') ? [python()] : []}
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
      </div>
    </div>
  );
}
