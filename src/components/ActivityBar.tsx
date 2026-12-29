import { Files, GraduationCap, ListChecks, PlayCircle, Settings } from 'lucide-react';
import type { ActivityView } from '../types';

interface ActivityBarProps {
  activeView: ActivityView;
  onSelect: (view: ActivityView) => void;
  onSettings: () => void;
}

const ITEMS: Array<{ view: ActivityView; label: string; icon: typeof Files }> = [
  { view: 'explorer', label: 'Explorer', icon: Files },
  { view: 'learn', label: 'Learn', icon: GraduationCap },
  { view: 'problems', label: 'Problems', icon: ListChecks },
  { view: 'shorts', label: 'CS50P Shorts', icon: PlayCircle },
];

export default function ActivityBar({ activeView, onSelect, onSettings }: ActivityBarProps) {
  return (
    <aside className="activitybar" aria-label="Primary navigation">
      <div className="activitybar-top">
        {ITEMS.map(({ view, label, icon: Icon }) => (
          <button
            key={view}
            className={`activity-btn ${activeView === view ? 'active' : ''}`}
            onClick={() => onSelect(view)}
            title={label}
            aria-label={label}
            aria-pressed={activeView === view}
          >
            <Icon size={22} strokeWidth={1.7} />
          </button>
        ))}
      </div>
      <div className="activitybar-bottom">
        <button
          className="activity-btn"
          onClick={onSettings}
          title="Settings & Reset"
          aria-label="Settings & Reset"
        >
          <Settings size={21} strokeWidth={1.7} />
        </button>
      </div>
    </aside>
  );
}
