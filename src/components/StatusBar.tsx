import { BookOpen, CheckCircle, Code } from 'lucide-react';

interface StatusBarProps {
  weekLabel: string;
  solvedProblems: number;
  totalProblems: number;
  pythonVersion: string;
}

export default function StatusBar({ weekLabel, solvedProblems, totalProblems, pythonVersion }: StatusBarProps) {
  return (
    <footer className="statusbar">
      <div className="statusbar-left">
        <span className="status-item">
          <BookOpen size={12} />
          {weekLabel}
        </span>
        <span className="status-item desktop-only">
          <CheckCircle size={12} />
          Problem sets: {solvedProblems}/{totalProblems} solved
        </span>
      </div>
      <div className="statusbar-right">
        <span className="status-item desktop-only">Spaces: 4</span>
        <span className="status-item desktop-only">UTF-8</span>
        <span className="status-item desktop-only">LF</span>
        <span className="status-item">
          <Code size={12} />
          Python
        </span>
        <span className="status-item">{pythonVersion}</span>
      </div>
    </footer>
  );
}
