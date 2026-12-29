import { LESSONS, type Lesson } from './course';
import { PROBLEMS, type Problem } from './problems';

export interface WeekMeta {
  id: string;
  week: string;
  number: string;
  title: string;
  tagline: string;
  blurb: string;
  notesUrl: string;
  psetUrl: string;
}

export const WEEKS: WeekMeta[] = [
  {
    id: 'week0',
    week: '0',
    number: '00',
    title: 'Functions, Variables',
    tagline: 'Start with the building blocks of every Python program.',
    blurb: 'print, input, strings, numbers, functions, and five short problems.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/0/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/0/',
  },
  {
    id: 'week1',
    week: '1',
    number: '01',
    title: 'Conditionals',
    tagline: 'Teach your programs to make decisions.',
    blurb: 'if, elif, else, booleans, match, and clean input validation.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/1/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/1/',
  },
  {
    id: 'week2',
    week: '2',
    number: '02',
    title: 'Loops',
    tagline: 'Repeat work, store collections, and look things up fast.',
    blurb: 'while, for, range, lists, dictionaries, and loop control.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/2/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/2/',
  },
  {
    id: 'week3',
    week: '3',
    number: '03',
    title: 'Exceptions',
    tagline: 'Handle bad input and runtime errors with confidence.',
    blurb: 'Tracebacks, try/except, raising errors, EOF, and robust input.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/3/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/3/',
  },
  {
    id: 'week4',
    week: '4',
    number: '04',
    title: 'Libraries',
    tagline: 'Reach beyond the built-ins.',
    blurb: 'math, random, requests, third-party packages, and argparse.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/4/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/4/',
  },
  {
    id: 'week5',
    week: '5',
    number: '05',
    title: 'Unit Tests',
    tagline: 'Prove your code works — and keep it working.',
    blurb: 'assert, pytest, edge cases, and test-driven thinking.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/5/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/5/',
  },
  {
    id: 'week6',
    week: '6',
    number: '06',
    title: 'File I/O',
    tagline: 'Read, write, and transform real data.',
    blurb: 'files, paths, CSV data, and working with images.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/6/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/6/',
  },
  {
    id: 'week7',
    week: '7',
    number: '07',
    title: 'Regular Expressions',
    tagline: 'Find patterns in text with precision.',
    blurb: 're.search, groups, anchors, validation, and substitution.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/7/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/7/',
  },
  {
    id: 'week8',
    week: '8',
    number: '08',
    title: 'Object-Oriented Programming',
    tagline: 'Model real-world ideas as objects.',
    blurb: 'classes, objects, methods, properties, and magic methods.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/8/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/8/',
  },
  {
    id: 'week9',
    week: '9',
    number: '09',
    title: 'Et Cetera',
    tagline: 'Polish your toolkit and build your final project.',
    blurb: 'sets, globals, type hints, argparse, and the final project.',
    notesUrl: 'https://cs50.harvard.edu/python/notes/9/',
    psetUrl: 'https://cs50.harvard.edu/python/psets/9/',
  },
];

export function getWeek(week: string): WeekMeta {
  return WEEKS.find((item) => item.week === week) ?? WEEKS[0];
}

export function getWeekById(id: string): WeekMeta {
  return WEEKS.find((item) => item.id === id) ?? WEEKS[0];
}

export function lessonsForWeek(week: string): Lesson[] {
  return LESSONS.filter((lesson) => lesson.week === week);
}

export function problemsForWeek(week: string): Problem[] {
  return PROBLEMS.filter((problem) => problem.week === week);
}

export function getFirstProblemForWeek(week: string): Problem | undefined {
  return problemsForWeek(week)[0];
}

export function weekIdForWeek(week: string): string {
  return `week${week}`;
}

export function weekForFile(path: string): string | null {
  const match = path.match(/^week(\d+)\//);
  return match ? match[1] : null;
}

export function weekLabel(week: WeekMeta): string {
  return `Week ${week.week} · ${week.title}`;
}
