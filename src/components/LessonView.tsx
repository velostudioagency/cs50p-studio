import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle,
  Circle,
  Clock,
  Copy,
  ExternalLink,
  FileCode,
  Film,
  Info,
  Lightbulb,
  ListChecks,
} from 'lucide-react';
import type { Lesson, LessonBlock, QuizQuestion } from '../data/course';
import { getFirstProblemForWeek, getWeek, lessonsForWeek } from '../data/curriculum';
import { PdfIcon } from './FileTypeIcon';

interface LessonViewProps {
  lesson: Lesson;
  completed: boolean;
  quizAnswers: Record<string, number>;
  onAnswer: (key: string, answer: number) => void;
  onMarkComplete: () => void;
  onToggleComplete: () => void;
  onOpenLesson: (id: string) => void;
  onOpenProblem: (id: string) => void;
  onOpenPractice: (file: string) => void;
}

export function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return <code key={index}>{part.slice(1, -1)}</code>;
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return <em key={index}>{part.slice(1, -1)}</em>;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

function CodeBlock({ block }: { block: Extract<LessonBlock, { type: 'code' }> }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="code-block">
      <div className="code-block-head">
        <span className="code-lang">
          <span className="code-lang-dot" />
          {block.file ?? 'python'}
        </span>
        <button className="code-copy" onClick={copy} title="Copy code">
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        <code>{block.code}</code>
      </pre>
      {block.caption && <div className="code-caption">{block.caption}</div>}
    </div>
  );
}

function Callout({ block }: { block: Extract<LessonBlock, { type: 'callout' }> }) {
  const tone = block.tone ?? 'info';
  const Icon = tone === 'tip' ? Lightbulb : tone === 'warning' ? AlertTriangle : Info;
  return (
    <div className={`callout ${tone}`}>
      <Icon size={18} className="callout-icon" />
      <div>
        {block.title && <div className="callout-title">{block.title}</div>}
        <div className="callout-text">
          <InlineText text={block.text} />
        </div>
      </div>
    </div>
  );
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="lesson-p">
          <InlineText text={block.text} />
        </p>
      );
    case 'h':
      return <h3 className="lesson-h">{block.text}</h3>;
    case 'code':
      return <CodeBlock block={block} />;
    case 'callout':
      return <Callout block={block} />;
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag className={`lesson-list ${block.ordered ? 'ordered' : ''}`}>
          {block.items.map((item, index) => (
            <li key={index}>
              <InlineText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case 'table':
      return (
        <div className="table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header}>
                    <InlineText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

function LectureCard({ lesson }: { lesson: Lesson }) {
  const lecture = lesson.lecture;
  if (!lecture) return null;
  const links = [
    { label: 'CS50 Video Player', url: lecture.videoUrl, icon: Film },
    { label: 'Lecture notes', url: lecture.notesUrl, icon: BookOpen },
    { label: 'Slides (PDF)', url: lecture.slidesUrl, icon: PdfIcon },
    { label: 'Source code', url: lecture.sourceUrl, icon: CodeIcon },
  ];
  return (
    <div className="lecture-card">
      <div className="lecture-top">
        <span className="lecture-badge">
          <Film size={13} />
          OFFICIAL LECTURE
        </span>
        <h3>{lecture.title}</h3>
        <p>Watch the full CS50P lecture here, or open it in the CS50 Video Player for chapters and transcripts.</p>
      </div>
      <div className="video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${lecture.youtubeId}?rel=0`}
          title={lecture.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="lecture-links">
        {links.map(({ label, url, icon: Icon }) => (
          <a key={label} href={url} target="_blank" rel="noreferrer" className="lecture-link">
            <Icon size={14} />
            {label}
            <ArrowUpRight size={12} />
          </a>
        ))}
      </div>
    </div>
  );
}

function CodeIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function Quiz({
  questions,
  lessonId,
  answers,
  onAnswer,
}: {
  questions: QuizQuestion[];
  lessonId: string;
  answers: Record<string, number>;
  onAnswer: (key: string, answer: number) => void;
}) {
  return (
    <section className="quiz-section">
      <div className="quiz-head">
        <span className="quiz-kicker">CHECK YOUR UNDERSTANDING</span>
        <h3>Quick check</h3>
        <p>Pick an answer to see instant feedback. Your choices are saved with your progress.</p>
      </div>
      {questions.map((question, questionIndex) => {
        const key = `${lessonId}:${question.id}`;
        const selected = answers[key];
        const answered = selected !== undefined;
        return (
          <div className="quiz-question" key={question.id}>
            <div className="quiz-question-title">
              <span>{String(questionIndex + 1).padStart(2, '0')}</span>
              <div>
                <InlineText text={question.question} />
              </div>
            </div>
            <div className="quiz-options">
              {question.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === question.answer;
                const isSelected = optionIndex === selected;
                let stateClass = '';
                if (answered) {
                  if (isCorrect) stateClass = 'correct';
                  else if (isSelected) stateClass = 'wrong';
                }
                return (
                  <button
                    key={optionIndex}
                    className={`quiz-option ${stateClass}`}
                    onClick={() => onAnswer(key, optionIndex)}
                    aria-pressed={isSelected}
                  >
                    <span className="quiz-letter">{String.fromCharCode(65 + optionIndex)}</span>
                    <span className="quiz-option-text">
                      <InlineText text={option} />
                    </span>
                    {answered && isCorrect && <Check size={15} className="quiz-mark correct" />}
                    {answered && isSelected && !isCorrect && <span className="quiz-x">×</span>}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className={`quiz-feedback ${selected === question.answer ? 'correct' : 'wrong'}`}>
                {selected === question.answer ? (
                  <CheckCircle size={16} />
                ) : (
                  <AlertTriangle size={16} />
                )}
                <div>
                  <strong>{selected === question.answer ? 'Correct.' : 'Not quite.'}</strong>{' '}
                  <InlineText text={question.explanation} />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

export default function LessonView({
  lesson,
  completed,
  quizAnswers,
  onAnswer,
  onMarkComplete,
  onToggleComplete,
  onOpenLesson,
  onOpenProblem,
  onOpenPractice,
}: LessonViewProps) {
  const week = getWeek(lesson.week);
  const weekLessons = lessonsForWeek(lesson.week);
  const localIndex = weekLessons.findIndex((item) => item.id === lesson.id);
  const previous = weekLessons[localIndex - 1];
  const next = weekLessons[localIndex + 1];
  const isFinalLesson = !next;
  const firstProblem = getFirstProblemForWeek(lesson.week);

  const goNext = () => {
    if (!completed) onMarkComplete();
    if (next) onOpenLesson(next.id);
    else if (firstProblem) onOpenProblem(firstProblem.id);
  };

  return (
    <div className="lesson-view">
      <article className="lesson-article">
        <div className="lesson-crumb">
          <span>CS50P</span>
          <span className="crumb-sep">/</span>
          <span>Week {week.week}</span>
          <span className="crumb-sep">/</span>
          <span>Lesson {lesson.number}</span>
        </div>

        <div className="lesson-header">
          <div className="lesson-header-top">
            <span className="lesson-number-badge">LESSON {lesson.number}</span>
            <span className="lesson-meta-item">
              <Clock size={13} /> {lesson.duration}
            </span>
            {completed && (
              <span className="lesson-complete-pill">
                <Check size={12} strokeWidth={3} /> Completed
              </span>
            )}
          </div>
          <h1>{lesson.title}</h1>
          <p className="lesson-summary">{lesson.summary}</p>
        </div>

        <LectureCard lesson={lesson} />

        <div className="lesson-body">
          {lesson.blocks.map((block, index) => (
            <Block block={block} key={index} />
          ))}
        </div>

        {lesson.practice && (
          <div className="practice-card">
            <div className="practice-icon">
              <FileCode size={22} />
            </div>
            <div className="practice-text">
              <div className="practice-kicker">PRACTICE IN THE EDITOR</div>
              <h3>{lesson.practice.label}</h3>
              <p>
                Open the starter file, experiment, and press <kbd>F5</kbd> to run it in the integrated terminal.
              </p>
            </div>
            <button className="primary-btn" onClick={() => onOpenPractice(lesson.practice!.file)}>
              Open file <ArrowUpRight size={15} />
            </button>
          </div>
        )}

        {isFinalLesson && firstProblem && (
          <div className="pset-cta">
            <div>
              <div className="practice-kicker">READY TO BUILD?</div>
              <h3>Open Problem Set {week.week}</h3>
              <p>{week.blurb}</p>
            </div>
            <button className="primary-btn" onClick={() => onOpenProblem(firstProblem.id)}>
              <ListChecks size={16} /> Start Problem Set {week.week}
            </button>
          </div>
        )}

        <Quiz
          questions={lesson.quiz}
          lessonId={lesson.id}
          answers={quizAnswers}
          onAnswer={onAnswer}
        />

        <div className="lesson-resources">
          <span className="resources-label">Official resources</span>
          <div className="resource-links">
            {lesson.resources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noreferrer"
                className="resource-chip"
              >
                {resource.label}
                <ExternalLink size={12} />
              </a>
            ))}
          </div>
        </div>

        <div className="lesson-footer">
          <div className="lesson-footer-left">
            {previous ? (
              <button className="ghost-btn" onClick={() => onOpenLesson(previous.id)}>
                <ArrowLeft size={15} /> {previous.shortTitle}
              </button>
            ) : (
              <span />
            )}
          </div>
          <div className="lesson-footer-right">
            <button
              className={`complete-btn ${completed ? 'done' : ''}`}
              onClick={onToggleComplete}
              title={completed ? 'Mark this lesson as not completed' : 'Mark this lesson as completed'}
            >
              {completed ? <CheckCircle size={16} /> : <Circle size={16} />}
              {completed ? 'Completed' : 'Mark complete'}
            </button>
            <button className="primary-btn" onClick={goNext}>
              {next ? (
                <>
                  Next: {next.shortTitle} <ArrowRight size={15} />
                </>
              ) : (
                <>
                  Open Problem Set {week.week} <ArrowRight size={15} />
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
