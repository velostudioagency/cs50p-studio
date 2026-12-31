import { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  ChevronRight,
  Clock,
  ExternalLink,
  Lightbulb,
  Loader,
  Play,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { Problem } from '../data/problems';
import { getWeek, problemsForWeek } from '../data/curriculum';
import type { GradeEntry } from '../types';
import { InlineText } from './LessonView';
import FileTypeIcon from './FileTypeIcon';

interface ProblemViewProps {
  problem: Problem;
  solved: boolean;
  grade?: GradeEntry;
  onGrade: () => void;
  onOpenFile: (path: string) => void;
  onOpenProblem: (id: string) => void;
  onToggleSolved: (problemId: string) => void;
}

function valueLabel(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return 'None';
  return String(value);
}

export default function ProblemView({
  problem,
  solved,
  grade,
  onGrade,
  onOpenFile,
  onOpenProblem,
  onToggleSolved,
}: ProblemViewProps) {
  const week = getWeek(problem.week);
  const weekProblems = problemsForWeek(problem.week);
  const index = weekProblems.findIndex((item) => item.id === problem.id);
  const previous = weekProblems[index - 1];
  const next = weekProblems[index + 1];
  const running = grade?.status === 'running';
  const result = grade?.status === 'done' ? grade.result : undefined;
  const passedCount = result ? result.checks.filter((check) => check.passed).length : 0;
  const testPanelRef = useRef<HTMLElement>(null);
  const previousStatusRef = useRef(grade?.status);

  useEffect(() => {
    if (
      previousStatusRef.current === 'running' &&
      (grade?.status === 'done' || grade?.status === 'error')
    ) {
      const timer = window.setTimeout(() => {
        testPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      previousStatusRef.current = grade?.status;
      return () => window.clearTimeout(timer);
    }
    previousStatusRef.current = grade?.status;
    return undefined;
  }, [grade?.status]);

  return (
    <div className="problem-view">
      <article className="problem-article">
        <div className="lesson-crumb">
          <span>CS50P</span>
          <span className="crumb-sep">/</span>
          <span>Problem Set {week.week}</span>
          <span className="crumb-sep">/</span>
          <span>
            Problem {String(index + 1).padStart(2, '0')} of {String(weekProblems.length).padStart(2, '0')}
          </span>
        </div>

        <div className="problem-header">
          <div className="problem-header-main">
            <div className="lesson-header-top">
              <span className="lesson-number-badge">
                {week.title.toUpperCase()} · PROBLEM {String(index + 1).padStart(2, '0')}
              </span>
              <span className="lesson-meta-item">
                <Clock size={13} /> {problem.estimate}
              </span>
              <span className="lesson-meta-item">{problem.difficulty}</span>
              {solved && (
                <span className="lesson-complete-pill">
                  <Check size={12} strokeWidth={3} /> Solved
                </span>
              )}
            </div>
            <h1>{problem.title}</h1>
            <p className="lesson-summary">{problem.tagline}</p>
          </div>
          <div className="problem-header-actions">
            <button className="secondary-btn" onClick={() => onOpenFile(problem.entry)}>
              <FileTypeIcon name={problem.entry} size={15} /> Open in editor
            </button>
            {problem.capstone ? (
              <button className="primary-btn" onClick={() => onToggleSolved(problem.id)}>
                {solved ? <Check size={15} /> : <Trophy size={14} />}
                {solved ? 'Project complete' : 'Mark complete'}
              </button>
            ) : (
              <button className="primary-btn" onClick={onGrade} disabled={running}>
                {running ? <Loader size={15} className="spin" /> : <Play size={14} fill="currentColor" />}
                {running ? 'Running checks…' : 'Run checks'}
              </button>
            )}
          </div>
        </div>

        <div className="problem-file-bar">
          <FileTypeIcon name={problem.entry} size={14} />
          <span>Your file</span>
          <button className="file-pill" onClick={() => onOpenFile(problem.entry)}>
            {problem.entry}
          </button>
        </div>

        <div className="problem-body">
          {problem.overview.map((paragraph, paragraphIndex) => (
            <p className="lesson-p" key={paragraphIndex}>
              <InlineText text={paragraph} />
            </p>
          ))}

          <h3 className="lesson-h">Your task</h3>
          <ul className="requirements-list">
            {problem.requirements.map((requirement, requirementIndex) => (
              <li key={requirementIndex}>
                <span className="requirement-check">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>
                  <InlineText text={requirement} />
                </span>
              </li>
            ))}
          </ul>

          {problem.reference && (
            <>
              <h3 className="lesson-h">{problem.reference.title}</h3>
              <div className="table-wrap problem-reference">
                <table className="lesson-table">
                  <thead>
                    <tr>
                      {problem.reference.headers.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {problem.reference.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {problem.reference.note && <p className="reference-note">{problem.reference.note}</p>}
            </>
          )}

          <h3 className="lesson-h">Examples</h3>
          <div className="example-grid">
            {problem.examples.map((example, exampleIndex) => (
              <div className="example-card" key={exampleIndex}>
                <div className="example-row">
                  <span className="example-label">Input</span>
                  <pre>{example.input}</pre>
                </div>
                <div className="example-divider" />
                <div className="example-row">
                  <span className="example-label">Output</span>
                  <pre>{example.output}</pre>
                </div>
              </div>
            ))}
          </div>

          <h3 className="lesson-h">Hints</h3>
          <div className="hint-list">
            {problem.hints.map((hint, hintIndex) => (
              <details className="hint" key={hintIndex}>
                <summary>
                  <Lightbulb size={15} />
                  <span>Hint {hintIndex + 1}</span>
                  <ChevronRight size={14} className="hint-chevron" />
                </summary>
                <div className="hint-body">
                  <InlineText text={hint} />
                </div>
              </details>
            ))}
          </div>
        </div>

        <section className="test-panel" ref={testPanelRef}>
          {problem.capstone ? (
            <>
              <div className="test-head">
                <div>
                  <div className="practice-kicker">CAPSTONE</div>
                  <h3>Your final project</h3>
                  <p>
                    This one is yours to design. Build something you care about, test it with real inputs, and
                    mark it complete when you are happy with it.
                  </p>
                </div>
                <button className="primary-btn" onClick={() => onToggleSolved(problem.id)}>
                  {solved ? <Check size={15} /> : <Trophy size={14} />}
                  {solved ? 'Project complete' : 'Mark complete'}
                </button>
              </div>
              {solved ? (
                <div className="result-banner pass">
                  <Trophy size={18} />
                  <span>Final project marked complete. Congratulations — you finished CS50P Studio.</span>
                </div>
              ) : (
                <div className="test-empty">
                  <div className="test-empty-icon">
                    <Play size={18} />
                  </div>
                  <div>
                    <strong>Ready when you are</strong>
                    <p>Build your project in week9/project/project.py, then mark it complete.</p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="test-head">
                <div>
                  <div className="practice-kicker">INSTANT FEEDBACK</div>
                  <h3>check50-style checks</h3>
                  <p>
                    We run your saved code with realistic inputs and compare its output with what CS50P
                    expects. Fix the first failing check, then run again.
                  </p>
                </div>
                <button className="primary-btn" onClick={onGrade} disabled={running}>
                  {running ? <Loader size={15} className="spin" /> : <Play size={14} fill="currentColor" />}
                  {running ? 'Running…' : 'Run checks'}
                </button>
              </div>

              {grade?.status === 'error' && (
                <div className="result-banner fail">
                  <AlertTriangle size={17} />
                  <span>{grade.error ?? 'Something went wrong while running the checks.'}</span>
                </div>
              )}

              {grade?.status === 'done' && result && (
                <>
                  <div className={`result-banner ${result.passed ? 'pass' : 'fail'}`}>
                    {result.passed ? <Trophy size={18} /> : <AlertTriangle size={18} />}
                    <span>
                      {result.passed
                        ? `All ${result.checks.length} checks passed. ${problem.title} is complete.`
                        : `${passedCount} of ${result.checks.length} checks passed. Fix the first failing check and run again.`}
                    </span>
                  </div>
                  <div className="check-list">
                    {result.checks.map((check) => {
                      const expected = check.expected;
                      const actual = check.actual;
                      return (
                        <div className={`check-row ${check.passed ? 'pass' : 'fail'}`} key={check.id}>
                          <div className="check-row-head">
                            {check.passed ? (
                              <CheckCircle size={16} className="check-icon pass" />
                            ) : (
                              <XCircle size={16} className="check-icon fail" />
                            )}
                            <span className="check-name">{check.name}</span>
                            {check.kind === 'function' && <span className="check-kind">function</span>}
                            {check.kind === 'cli' && <span className="check-kind">program</span>}
                          </div>
                          {!check.passed && (
                            <div className="check-detail">
                              {check.input !== undefined && (
                                <div className="check-input">
                                  stdin <code>{JSON.stringify(check.input)}</code>
                                </div>
                              )}
                              {check.error && <pre className="check-error">{check.error}</pre>}
                              {check.expected !== undefined && (
                                <div className="diff-grid">
                                  <div>
                                    <span>Expected</span>
                                    <pre>{valueLabel(expected)}</pre>
                                  </div>
                                  <div>
                                    <span>Actual</span>
                                    <pre>{actual === null || actual === undefined ? '(no output)' : valueLabel(actual)}</pre>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {!grade && (
                <div className="test-empty">
                  <div className="test-empty-icon">
                    <Play size={18} />
                  </div>
                  <div>
                    <strong>No checks run yet</strong>
                    <p>Open the file, write your solution, then click Run checks.</p>
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        <div className="official-note">
          <ExternalLink size={15} />
          <p>
            These checks are local practice checks. To receive official CS50 credit, submit your file with{' '}
            <code>submit50</code> on the{' '}
            <a href={week.psetUrl} target="_blank" rel="noreferrer">
              Problem Set {week.week} page
            </a>
            .
          </p>
        </div>

        <div className="lesson-footer">
          <div className="lesson-footer-left">
            {previous ? (
              <button className="ghost-btn" onClick={() => onOpenProblem(previous.id)}>
                <ArrowLeft size={15} /> {previous.title}
              </button>
            ) : (
              <span />
            )}
          </div>
          <div className="lesson-footer-right">
            {next ? (
              <button className="primary-btn" onClick={() => onOpenProblem(next.id)}>
                Next: {next.title} <ArrowRight size={15} />
              </button>
            ) : (
              weekProblems[0] && (
                <button className="primary-btn" onClick={() => onOpenProblem(weekProblems[0].id)}>
                  Back to Problem 1 <ArrowRight size={15} />
                </button>
              )
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
