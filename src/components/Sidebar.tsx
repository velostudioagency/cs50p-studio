import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  ExternalLink,
  FileCode,
  Folder,
  FolderOpen,
  PlayCircle,
} from 'lucide-react';
import type { ActivityView, Tab } from '../types';
import { SHORTS } from '../data/course';
import { WEEKS, getWeekById, lessonsForWeek, problemsForWeek } from '../data/curriculum';

interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'folder';
  children: FileNode[];
}

function buildFileTree(paths: string[]): FileNode[] {
  const root: FileNode[] = [];
  for (const fullPath of [...paths].sort((a, b) => a.localeCompare(b))) {
    const parts = fullPath.split('/');
    let current = root;
    let acc = '';
    parts.forEach((part, index) => {
      acc = acc ? `${acc}/${part}` : part;
      const isFile = index === parts.length - 1;
      let node = current.find((item) => item.name === part && item.type === (isFile ? 'file' : 'folder'));
      if (!node) {
        node = { name: part, path: acc, type: isFile ? 'file' : 'folder', children: [] };
        current.push(node);
      }
      if (!isFile) current = node.children;
    });
  }
  const sortNodes = (nodes: FileNode[]) => {
    nodes.sort((a, b) => {
      if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    nodes.forEach((node) => sortNodes(node.children));
  };
  sortNodes(root);
  return root;
}

interface SidebarProps {
  view: ActivityView;
  activeTab: Tab | null;
  files: Record<string, string>;
  selectedWeekId: string;
  completedLessons: string[];
  solvedProblems: string[];
  onSelectWeek: (id: string) => void;
  onOpenLesson: (id: string) => void;
  onOpenProblem: (id: string) => void;
  onOpenFile: (path: string) => void;
}

function WeekSwitcher({
  selectedWeekId,
  completedLessons,
  solvedProblems,
  onSelectWeek,
}: {
  selectedWeekId: string;
  completedLessons: string[];
  solvedProblems: string[];
  onSelectWeek: (id: string) => void;
}) {
  return (
    <div className="week-switcher" role="tablist" aria-label="Choose a week">
      {WEEKS.map((week) => {
        const lessons = lessonsForWeek(week.week);
        const problems = problemsForWeek(week.week);
        const doneLessons = lessons.filter((lesson) => completedLessons.includes(lesson.id)).length;
        const doneProblems = problems.filter((problem) => solvedProblems.includes(problem.id)).length;
        const complete = doneLessons === lessons.length && doneProblems === problems.length;
        return (
          <button
            key={week.id}
            role="tab"
            aria-selected={week.id === selectedWeekId}
            className={`week-switch ${week.id === selectedWeekId ? 'active' : ''}`}
            onClick={() => onSelectWeek(week.id)}
            title={`Week ${week.week} · ${week.title}`}
          >
            <span className="week-switch-num">W{week.week}</span>
            {complete ? <Check size={11} strokeWidth={3} /> : <span className="week-switch-dot" />}
          </button>
        );
      })}
    </div>
  );
}

function ExplorerView({
  activeTab,
  files,
  selectedWeekId,
  completedLessons,
  solvedProblems,
  onSelectWeek,
  onOpenLesson,
  onOpenProblem,
  onOpenFile,
}: Omit<SidebarProps, 'view'>) {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const week = getWeekById(selectedWeekId);
  const weekLessons = lessonsForWeek(week.week);
  const weekProblems = problemsForWeek(week.week);
  const prefix = `week${week.week}/`;
  const visiblePaths = Object.keys(files).filter((path) => path === 'README.md' || path.startsWith(prefix));
  const tree = buildFileTree(visiblePaths);

  const doneLessons = weekLessons.filter((lesson) => completedLessons.includes(lesson.id)).length;
  const doneProblems = weekProblems.filter((problem) => solvedProblems.includes(problem.id)).length;
  const totalDone = doneLessons + doneProblems;
  const totalItems = weekLessons.length + weekProblems.length;
  const percent = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;

  const nextLesson = weekLessons.find((lesson) => !completedLessons.includes(lesson.id));
  const nextProblem = weekProblems.find((problem) => !solvedProblems.includes(problem.id));
  const nextAction = nextLesson
    ? { label: `Continue: ${nextLesson.shortTitle}`, run: () => onOpenLesson(nextLesson.id) }
    : nextProblem
      ? { label: `Continue: ${nextProblem.title}`, run: () => onOpenProblem(nextProblem.id) }
      : { label: 'Review this week', run: () => onOpenLesson(weekLessons[0].id) };

  const toggleFolder = (path: string) => {
    setCollapsed((previous) => {
      const next = new Set(previous);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

  const renderNodes = (nodes: FileNode[], depth = 0) =>
    nodes.map((node) => {
      if (node.type === 'folder') {
        const isCollapsed = collapsed.has(node.path);
        return (
          <div key={node.path}>
            <button
              className="tree-row folder"
              style={{ paddingLeft: 10 + depth * 13 }}
              onClick={() => toggleFolder(node.path)}
            >
              {isCollapsed ? (
                <ChevronRight size={14} className="tree-chevron" />
              ) : (
                <ChevronDown size={14} className="tree-chevron" />
              )}
              {isCollapsed ? (
                <Folder size={15} className="folder-icon" />
              ) : (
                <FolderOpen size={15} className="folder-icon" />
              )}
              <span className="tree-label">{node.name}</span>
            </button>
            {!isCollapsed && renderNodes(node.children, depth + 1)}
          </div>
        );
      }
      const selected = activeTab?.kind === 'file' && activeTab.path === node.path;
      return (
        <button
          key={node.path}
          className={`tree-row file ${selected ? 'selected' : ''}`}
          style={{ paddingLeft: 28 + depth * 13 }}
          onClick={() => onOpenFile(node.path)}
          title={node.path}
        >
          <FileCode size={15} className={node.name.endsWith('.py') ? 'py-icon' : 'md-icon'} />
          <span className="tree-label">{node.name}</span>
        </button>
      );
    });

  return (
    <div className="sidebar-scroll">
      <WeekSwitcher
        selectedWeekId={selectedWeekId}
        completedLessons={completedLessons}
        solvedProblems={solvedProblems}
        onSelectWeek={onSelectWeek}
      />

      <div className="course-card">
        <div className="course-card-top">
          <span className="course-pill">WEEK {week.number}</span>
          <span className="course-percent">{percent}%</span>
        </div>
        <h2>{week.title}</h2>
        <p>{week.tagline}</p>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="course-card-meta">
          <span>{doneLessons}/{weekLessons.length} lessons</span>
          <span>{doneProblems}/{weekProblems.length} problems</span>
        </div>
        <button className="primary-btn small course-continue" onClick={nextAction.run}>
          {nextAction.label}
          <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="sidebar-section-heading">
        <span>Workspace</span>
        <span className="sidebar-section-hint">cs50p/week{week.week}</span>
      </div>
      <div className="tree">{renderNodes(tree)}</div>
      <div className="sidebar-footnote">
        <span className="status-dot green" />
        Files save automatically in this browser
      </div>
    </div>
  );
}

function LearnView({
  activeTab,
  completedLessons,
  onOpenLesson,
}: Pick<SidebarProps, 'activeTab' | 'completedLessons' | 'onOpenLesson'>) {
  const totalLessons = WEEKS.reduce((sum, week) => sum + lessonsForWeek(week.week).length, 0);
  const done = WEEKS.reduce(
    (sum, week) =>
      sum + lessonsForWeek(week.week).filter((lesson) => completedLessons.includes(lesson.id)).length,
    0,
  );
  const percent = totalLessons ? Math.round((done / totalLessons) * 100) : 0;

  return (
    <div className="sidebar-scroll">
      <div className="learn-summary">
        <div className="eyebrow">CS50P · {WEEKS.length} WEEKS</div>
        <h2>Learn Python</h2>
        <div className="progress-row">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
          <span>{done}/{totalLessons}</span>
        </div>
      </div>

      {WEEKS.map((week) => {
        const lessons = lessonsForWeek(week.week);
        const doneInWeek = lessons.filter((lesson) => completedLessons.includes(lesson.id)).length;
        return (
          <div className="week-group" key={week.id}>
            <div className="week-group-head">
              <div className="week-group-heading">
                <span className="week-group-num">WEEK {week.week}</span>
                <span className="week-group-title">{week.title}</span>
              </div>
              <span className="week-group-count">
                {doneInWeek}/{lessons.length}
              </span>
            </div>
            <div className="lesson-list">
              {lessons.map((lesson) => {
                const doneLesson = completedLessons.includes(lesson.id);
                const active = activeTab?.kind === 'lesson' && activeTab.lessonId === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    className={`lesson-row ${active ? 'active' : ''} ${doneLesson ? 'done' : ''}`}
                    onClick={() => onOpenLesson(lesson.id)}
                  >
                    <span className="lesson-num">{lesson.number}</span>
                    <span className="lesson-row-info">
                      <span className="lesson-row-title">{lesson.shortTitle}</span>
                      <span className="lesson-row-meta">{lesson.duration}</span>
                    </span>
                    {doneLesson ? (
                      <span className="lesson-check">
                        <Check size={12} strokeWidth={3} />
                      </span>
                    ) : (
                      <Circle size={14} className="lesson-open-circle" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="sidebar-footnote">All {WEEKS.length} weeks are playable, from Week 0 through the final project.</div>
    </div>
  );
}

function ProblemsView({
  activeTab,
  solvedProblems,
  selectedWeekId,
  onOpenProblem,
}: Pick<SidebarProps, 'activeTab' | 'solvedProblems' | 'selectedWeekId' | 'onOpenProblem'>) {
  const selectedWeek = getWeekById(selectedWeekId);
  const totalProblems = WEEKS.reduce((sum, week) => sum + problemsForWeek(week.week).length, 0);
  const solved = WEEKS.reduce(
    (sum, week) =>
      sum + problemsForWeek(week.week).filter((problem) => solvedProblems.includes(problem.id)).length,
    0,
  );

  return (
    <div className="sidebar-scroll">
      <div className="learn-summary">
        <div className="eyebrow">PROBLEM SETS 0–9</div>
        <h2>Build and prove it</h2>
        <p className="summary-note">Pick a week, solve its programs, and run the checks.</p>
        <div className="progress-row">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(solved / totalProblems) * 100}%` }} />
          </div>
          <span>{solved}/{totalProblems}</span>
        </div>
      </div>

      {WEEKS.map((week) => {
        const problems = problemsForWeek(week.week);
        return (
          <div className="week-group" key={week.id}>
            <div className="week-group-head">
              <div className="week-group-heading">
                <span className="week-group-num">PROBLEM SET {week.week}</span>
                <span className="week-group-title">{week.title}</span>
              </div>
              <a
                className="week-group-link"
                href={week.psetUrl}
                target="_blank"
                rel="noreferrer"
                title={`Official Problem Set ${week.week}`}
              >
                <ExternalLink size={12} />
              </a>
            </div>
            <div className="problem-list">
              {problems.map((problem, index) => {
                const isSolved = solvedProblems.includes(problem.id);
                const active = activeTab?.kind === 'problem' && activeTab.problemId === problem.id;
                return (
                  <button
                    key={problem.id}
                    className={`problem-row ${active ? 'active' : ''} ${isSolved ? 'solved' : ''}`}
                    onClick={() => onOpenProblem(problem.id)}
                  >
                    <span className={`problem-status ${isSolved ? 'solved' : ''}`}>
                      {isSolved ? <Check size={12} strokeWidth={3} /> : String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="problem-row-info">
                      <span className="problem-row-title">{problem.title}</span>
                      <span className="problem-row-meta">
                        {problem.difficulty} · {problem.estimate}
                      </span>
                    </span>
                    {isSolved && <span className="solved-text">Solved</span>}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="official-card">
        <div className="official-card-title">
          <ExternalLink size={14} />
          Official submission
        </div>
        <p>
          These checks are for practice. To get CS50 credit, submit your files with <code>submit50</code> on
          the official Problem Set {selectedWeek.week} page.
        </p>
        <a href={selectedWeek.psetUrl} target="_blank" rel="noreferrer" className="text-link">
          Open Problem Set {selectedWeek.week} <ArrowUpRight size={13} />
        </a>
      </div>
    </div>
  );
}

function ShortsView() {
  return (
    <div className="sidebar-scroll">
      <div className="learn-summary">
        <div className="eyebrow">CS50P SHORTS</div>
        <h2>Quick concept videos</h2>
        <p className="summary-note">Short videos from CS50P that reinforce every week of the course.</p>
      </div>
      {WEEKS.map((week) => {
        const shorts = SHORTS.filter((short) => short.week === week.week);
        return (
          <div className="week-group" key={week.id}>
            <div className="week-group-head">
              <div className="week-group-heading">
                <span className="week-group-num">WEEK {week.week}</span>
                <span className="week-group-title">{week.title}</span>
              </div>
            </div>
            <div className="shorts-list">
              {shorts.map((short) => (
                <a key={short.title} href={short.url} target="_blank" rel="noreferrer" className="short-card">
                  <span className="short-icon">
                    <PlayCircle size={18} />
                  </span>
                  <span className="short-info">
                    <span className="short-title">{short.title}</span>
                    <span className="short-blurb">{short.blurb}</span>
                  </span>
                  <ArrowUpRight size={14} className="short-arrow" />
                </a>
              ))}
            </div>
          </div>
        );
      })}
      <div className="sidebar-section-heading spaced">
        <span>Official resources</span>
      </div>
      <div className="official-links">
        {[
          { label: 'CS50P course home', url: 'https://cs50.harvard.edu/python/' },
          ...[...WEEKS]
            .sort((a, b) => Number(a.week) - Number(b.week))
            .flatMap((week) => [
              { label: `Lecture ${week.week} notes`, url: week.notesUrl },
              { label: `Problem Set ${week.week}`, url: week.psetUrl },
            ]),
          { label: 'CS50P syllabus', url: 'https://cs50.harvard.edu/python/syllabus/' },
        ].map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="official-link">
            <span>{link.label}</span>
            <ExternalLink size={13} />
          </a>
        ))}
      </div>
      <div className="sidebar-footnote">
        <Clock size={12} /> Links open the official CS50P site in a new tab.
      </div>
    </div>
  );
}

export default function Sidebar(props: SidebarProps) {
  const { view } = props;
  const titles: Record<ActivityView, string> = {
    explorer: 'Explorer',
    learn: 'Learn',
    problems: 'Problems',
    shorts: 'Shorts',
  };
  const week = getWeekById(props.selectedWeekId);
  return (
    <aside className="sidebar" aria-label={titles[view]}>
      <div className="sidebar-header">
        <span>{titles[view]}</span>
        {view === 'explorer' && <span className="sidebar-header-badge">WEEK {week.week}</span>}
      </div>
      {view === 'explorer' && <ExplorerView {...props} />}
      {view === 'learn' && <LearnView {...props} />}
      {view === 'problems' && <ProblemsView {...props} />}
      {view === 'shorts' && <ShortsView />}
    </aside>
  );
}
