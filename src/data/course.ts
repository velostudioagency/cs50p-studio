import { REST_LESSONS } from './course-rest';

export type LessonBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'code'; code: string; caption?: string; file?: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'callout'; tone?: 'info' | 'tip' | 'warning'; title?: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface LessonPractice {
  file: string;
  label: string;
}

export interface LectureInfo {
  title: string;
  youtubeId: string;
  videoUrl: string;
  notesUrl: string;
  slidesUrl: string;
  sourceUrl: string;
}

export interface Lesson {
  id: string;
  week: string;
  number: string;
  title: string;
  shortTitle: string;
  duration: string;
  summary: string;
  blocks: LessonBlock[];
  quiz: QuizQuestion[];
  practice?: LessonPractice;
  resources: Array<{ label: string; url: string }>;
  lecture?: LectureInfo;
}

export const COURSE_URL = 'https://cs50.harvard.edu/python/';
export const NOTES_URL = 'https://cs50.harvard.edu/python/notes/0/';
export const PSET_URL = 'https://cs50.harvard.edu/python/psets/0/';
export const NOTES_URL_2 = 'https://cs50.harvard.edu/python/notes/2/';
export const PSET_URL_2 = 'https://cs50.harvard.edu/python/psets/2/';
export const NOTES_URL_3 = 'https://cs50.harvard.edu/python/notes/3/';
export const PSET_URL_3 = 'https://cs50.harvard.edu/python/psets/3/';
export const VIDEO_URL = 'https://video.cs50.io/JP7ITIXGpHk';

const CORE_LESSONS: Lesson[] = [
  {
    id: 'welcome',
    week: '0',
    number: '00',
    title: 'Welcome to CS50P',
    shortTitle: 'Welcome & Lecture',
    duration: '15 min + lecture',
    summary:
      'Meet your studio, see how the course works, and watch the official Lecture 0 from CS50’s Introduction to Programming with Python.',
    lecture: {
      title: 'CS50P — Lecture 0: Functions, Variables',
      youtubeId: 'JP7ITIXGpHk',
      videoUrl: VIDEO_URL,
      notesUrl: NOTES_URL,
      slidesUrl: 'https://cdn.cs50.net/python/2022/x/lectures/0/lecture0.pdf',
      sourceUrl: 'https://cdn.cs50.net/python/2022/x/lectures/0/src0/',
    },
    blocks: [
      {
        type: 'p',
        text: 'Welcome to **CS50P Studio**, a VS Code-style workspace built around Harvard’s free *CS50’s Introduction to Programming with Python*. You will learn by reading focused lessons, editing real Python files, running programs in a terminal, and checking your work against the same behaviours CS50 expects.',
      },
      { type: 'h', text: 'How each week works' },
      {
        type: 'list',
        items: [
          '**Learn** — work through the lesson in the Learn panel, then answer the quick checks.',
          '**Code** — open a file in the workspace, edit it, and press Run (or F5).',
          '**Experiment** — use the Terminal to run Python and type program input when prompted.',
          '**Prove it** — open Problem Set 0, run the built-in checks, and get instant feedback.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Your work is saved automatically',
        text: 'Every edit and every completed lesson is stored in your browser on this computer. Use the settings gear to reset a file or all of your progress.',
      },
      { type: 'h', text: 'Week 0 at a glance' },
      {
        type: 'p',
        text: 'This week is about **functions, variables, and the building blocks of every Python program**: `print`, `input`, `str`, `int`, `float`, `def`, and `return`. You will finish by solving five short problems from CS50P.',
      },
      {
        type: 'p',
        text: 'Watch the official lecture below, or jump straight into Lesson 01 if you prefer learning by doing. The lecture is about two hours; the lessons distil the same ideas into focused, interactive steps.',
      },
    ],
    quiz: [
      {
        id: 'welcome-1',
        question: 'What is the best way to check whether your code works?',
        options: [
          'Read it carefully once',
          'Run it with several inputs and compare the output',
          'Add more comments',
          'Make it longer',
        ],
        answer: 1,
        explanation:
          'Programs are tested by running them. Try normal inputs, edge cases, and inputs that should stay unchanged.',
      },
      {
        id: 'welcome-2',
        question: 'How do you run the file that is open in the editor?',
        options: [
          'Press F5 or click Run',
          'Click Complete lesson',
          'Open Settings',
          'Type help in the terminal',
        ],
        answer: 0,
        explanation:
          'F5 and the Run button execute the current Python file in the integrated terminal.',
      },
    ],
    resources: [
      { label: 'CS50P course home', url: COURSE_URL },
      { label: 'Lecture 0 notes', url: NOTES_URL },
      { label: 'Problem Set 0', url: PSET_URL },
    ],
  },
  {
    id: 'hello',
    week: '0',
    number: '01',
    title: 'Hello, World',
    shortTitle: 'Hello, World',
    duration: '8 min',
    summary:
      'Use Python’s print function, pass it an argument, and learn to read your first bugs without panicking.',
    blocks: [
      {
        type: 'p',
        text: 'A **function** is a reusable action. Python ships with many built-in functions. `print` is the one that writes text to the terminal.',
      },
      { type: 'code', code: 'print("hello, world")' },
      {
        type: 'p',
        text: 'The parentheses **call** the function; the value inside them is its **argument**. Text inside quotes is a **string**, whose type is `str`.',
      },
      { type: 'h', text: 'Reading a bug' },
      {
        type: 'p',
        text: 'Computers take instructions literally. If you forget a quotation mark or a closing parenthesis, Python reports a `SyntaxError` and usually points to the line where things went wrong.',
      },
      {
        type: 'code',
        code: 'print("hello, world"',
        caption: 'This raises a SyntaxError: the closing parenthesis is missing.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Read the last line first',
        text: 'Error messages are clues, not verdicts. Start at the bottom, find the file and line number, then look just before the reported spot for the actual mistake.',
      },
      { type: 'h', text: 'Several prints' },
      {
        type: 'code',
        code: 'print("hello,")\nprint("world")',
        caption: 'Each print starts a new line.',
      },
      {
        type: 'p',
        text: 'Programs execute from top to bottom. Later you will see how a single `print` call can produce the same output, but for now notice that order matters.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Try it',
        text: 'Open the practice file, change the message, and add another print. Then press F5 and watch the terminal.',
      },
    ],
    quiz: [
      {
        id: 'hello-1',
        question: 'Which part of `print("hello, world")` is the argument?',
        options: ['print', 'The parentheses', '"hello, world"', 'There is no argument'],
        answer: 2,
        explanation: 'The value passed inside the parentheses is the argument: the string "hello, world".',
      },
      {
        id: 'hello-2',
        question: 'What does a SyntaxError usually mean?',
        options: [
          'The program ran too slowly',
          'Python could not parse the code as written',
          'The output is in the wrong language',
          'Your input contained spaces',
        ],
        answer: 1,
        explanation:
          'A SyntaxError means Python could not understand the structure of your code — often a missing quote, parenthesis, or colon.',
      },
    ],
    practice: { file: 'week0/examples/hello.py', label: 'Practice: hello.py' },
    resources: [
      { label: 'Lecture 0 notes', url: NOTES_URL },
      { label: 'Short: Functions', url: 'https://cs50.harvard.edu/python/shorts/functions/' },
    ],
  },
  {
    id: 'variables',
    week: '0',
    number: '02',
    title: 'Input & Variables',
    shortTitle: 'Input & Variables',
    duration: '9 min',
    summary:
      'Ask the user for text with input, store it in a variable, and use comments and pseudocode to plan before you code.',
    blocks: [
      {
        type: 'p',
        text: 'Programs become useful when they respond to people. `input` asks the user for text; a **variable** stores that text so you can use it later.',
      },
      {
        type: 'code',
        code: 'name = input("What\'s your name? ")\nprint("hello, " + name)',
        caption: 'The prompt appears in the terminal while the program waits for input.',
      },
      {
        type: 'p',
        text: 'The `=` sign is **assignment**: Python evaluates the right-hand side first, then stores the result under the name on the left. `input` always returns a `str`.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Quotes vs. variables',
        text: '`print("hello, name")` prints the literal word `name`. `print("hello, " + name)` prints whatever the variable contains.',
      },
      { type: 'h', text: 'Using commas' },
      {
        type: 'code',
        code: 'name = input("What\'s your name? ")\nprint("hello,", name)',
        caption: 'print adds a single space between separate arguments.',
      },
      {
        type: 'p',
        text: 'Passing several arguments to `print` is often cleaner than gluing strings together with `+`. It also works when the values are not strings, like numbers.',
      },
      { type: 'h', text: 'Comments and pseudocode' },
      {
        type: 'p',
        text: 'A **comment** starts with `#`. Python ignores it; people use comments to explain intent or outline steps. **Pseudocode** is a short, plain-language plan you write before coding.',
      },
      {
        type: 'code',
        code: '# Ask the user for their name\nname = input("What\'s your name? ")\n\n# Greet the user\nprint("hello,", name)',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Try it',
        text: 'Ask for a name and a favorite food, then print a sentence that uses both variables. Add a comment above each step.',
      },
    ],
    quiz: [
      {
        id: 'variables-1',
        question: 'What type does `input()` return?',
        options: ['int', 'str', 'float', 'bool'],
        answer: 1,
        explanation: 'input() always returns a string, even when the user types digits.',
      },
      {
        id: 'variables-2',
        question: 'After `x = 5`, what does `x` hold?',
        options: ['The text "x"', 'The number 5', 'Nothing until it is printed', 'A function'],
        answer: 1,
        explanation: 'Assignment stores the value on the right (the integer 5) under the name on the left.',
      },
    ],
    practice: { file: 'week0/examples/variables.py', label: 'Practice: variables.py' },
    resources: [
      { label: 'Lecture 0 notes', url: NOTES_URL },
      { label: 'Short: Variables', url: 'https://cs50.harvard.edu/python/shorts/variables/' },
    ],
  },
  {
    id: 'strings',
    week: '0',
    number: '03',
    title: 'Strings & f-strings',
    shortTitle: 'Strings & f-strings',
    duration: '12 min',
    summary:
      'Clean up text with string methods, combine values with f-strings, and fix the classic quotation-mark bug.',
    blocks: [
      {
        type: 'p',
        text: 'A string is a sequence of characters. Python gives strings many **methods** — functions attached to a value that return a new, cleaned-up copy.',
      },
      { type: 'h', text: 'Useful string methods' },
      {
        type: 'table',
        headers: ['Method', 'What it does', 'Example'],
        rows: [
          ['`.strip()`', 'Removes leading and trailing whitespace', '`"  hi  ".strip()` → `"hi"`'],
          ['`.lower()`', 'Makes every letter lowercase', '`"CS50".lower()` → `"cs50"`'],
          ['`.upper()`', 'Makes every letter uppercase', '`"hi".upper()` → `"HI"`'],
          ['`.title()`', 'Capitalizes each word', '`"david malan".title()` → `"David Malan"`'],
          ['`.capitalize()`', 'Capitalizes the first letter only', '`"david malan".capitalize()` → `"David malan"`'],
          ['`.split()`', 'Breaks a string into a list of words', '`"a b c".split()` → `["a", "b", "c"]`'],
        ],
      },
      {
        type: 'p',
        text: 'Methods do not change the original string. You have to use the returned value, for example `name = name.strip().title()`. Methods can be chained left to right.',
      },
      { type: 'code', code: 'name = input("What\'s your name? ").strip().title()\nprint(f"hello, {name}")' },
      {
        type: 'p',
        text: 'An **f-string** starts with an `f` before the opening quote. Anything inside braces is replaced by its value. This is the clearest way to combine text and variables.',
      },
      { type: 'h', text: 'Joining and formatting' },
      {
        type: 'code',
        code: 'first = input("First name: ").strip()\nlast = input("Last name: ").strip()\nprint(f"Hello, {first} {last}!".upper())',
        caption: 'Methods work on the finished string too.',
      },
      {
        type: 'p',
        text: 'You can also control how numbers look inside f-strings: `{price:.2f}` prints two digits after the decimal point, and `{count:,}` adds thousands separators.',
      },
      { type: 'h', text: 'The apostrophe problem' },
      {
        type: 'p',
        text: 'If your string uses double quotes, an apostrophe inside is harmless: `"What\'s your name? "`. If you use single quotes, either switch to double quotes or escape the apostrophe with a backslash.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Quotes must match',
        text: 'In `print("hello)`, the string never ends, so Python keeps reading until it finds another quote or reaches the end of the file.',
      },
    ],
    quiz: [
      {
        id: 'strings-1',
        question: 'What does `"  Ada  ".strip().upper()` return?',
        options: ['"  ADA  "', '"ada"', '"ADA"', '"Ada"'],
        answer: 2,
        explanation: 'strip() removes the spaces first, then upper() makes every letter uppercase: "ADA".',
      },
      {
        id: 'strings-2',
        question: 'Which f-string prints `Total: 3.50` when `total = 3.5`?',
        options: [
          'f"Total: {total}"',
          'f"Total: {total:.2f}"',
          'f"Total: {total:2}"',
          '"Total: {total:.2f}"',
        ],
        answer: 1,
        explanation: 'The f prefix enables interpolation, and :.2f formats the number with two decimal places.',
      },
    ],
    practice: { file: 'week0/examples/strings.py', label: 'Practice: strings.py' },
    resources: [
      { label: 'Lecture 0 notes', url: NOTES_URL },
      { label: 'Python string methods', url: 'https://docs.python.org/3/library/stdtypes.html#string-methods' },
    ],
  },
  {
    id: 'numbers',
    week: '0',
    number: '04',
    title: 'Integers & Floats',
    shortTitle: 'Integers & Floats',
    duration: '11 min',
    summary:
      'Convert text to numbers, do arithmetic with ints and floats, and format money neatly with f-strings.',
    blocks: [
      {
        type: 'p',
        text: 'Python has two everyday number types: `int` for whole numbers and `float` for numbers with a decimal point. Text from `input` must be converted before doing math.',
      },
      {
        type: 'code',
        code: 'age = int(input("How old are you? "))\nprint(f"Next year you will be {age + 1}.")',
      },
      { type: 'h', text: 'Arithmetic operators' },
      {
        type: 'table',
        headers: ['Operator', 'Meaning', 'Example'],
        rows: [
          ['`+`', 'Addition', '`7 + 2` → `9`'],
          ['`-`', 'Subtraction', '`7 - 2` → `5`'],
          ['`*`', 'Multiplication', '`7 * 2` → `14`'],
          ['`/`', 'Division — always returns a float', '`7 / 2` → `3.5`'],
          ['`//`', 'Floor division', '`7 // 2` → `3`'],
          ['`%`', 'Remainder (modulo)', '`7 % 2` → `1`'],
          ['`**`', 'Exponentiation', '`7 ** 2` → `49`'],
        ],
      },
      { type: 'h', text: 'Floats in the real world' },
      {
        type: 'code',
        code: 'price = float(input("Price: "))\ntax = price * 0.15\nprint(f"Total: ${price + tax:.2f}")',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Why not always use floats?',
        text: 'Floats are stored in binary, so some decimals are approximations: `0.1 + 0.2` gives `0.30000000000000004`. For money in larger programs, use Python’s `decimal` module or work in cents. For CS50P Week 0, `:.2f` formatting is enough.',
      },
      {
        type: 'p',
        text: 'You can also explore Python one line at a time in **interactive mode** by running `python` in a terminal and typing expressions. This studio’s terminal runs files, but the idea is the same: Python evaluates an expression and shows its value.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Don’t add strings and numbers',
        text: '`"5" + 1` raises a `TypeError`; convert first: `int("5") + 1`.',
      },
    ],
    quiz: [
      {
        id: 'numbers-1',
        question: 'What is the value of `17 // 5`?',
        options: ['3.4', '3', '2', '4'],
        answer: 1,
        explanation: '// is floor division, so 17 divided by 5 is 3 with a remainder of 2 — the result is 3.',
      },
      {
        id: 'numbers-2',
        question: 'Which expression converts the text `"2.5"` to a number you can multiply?',
        options: ['int("2.5")', 'str("2.5")', 'float("2.5")', 'input("2.5")'],
        answer: 2,
        explanation: 'float("2.5") returns the number 2.5. int("2.5") raises a ValueError because "2.5" is not an integer literal.',
      },
    ],
    practice: { file: 'week0/examples/numbers.py', label: 'Practice: numbers.py' },
    resources: [
      { label: 'Lecture 0 notes', url: NOTES_URL },
      { label: 'Python numeric types', url: 'https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex' },
    ],
  },
  {
    id: 'functions',
    week: '0',
    number: '05',
    title: 'Functions, Return & Scope',
    shortTitle: 'Functions & Return',
    duration: '13 min',
    summary:
      'Define your own functions with def, send values back with return, and understand why main is a convention rather than magic.',
    blocks: [
      {
        type: 'p',
        text: 'As programs grow, group reusable steps into your own functions with `def`. A function can take **parameters**, perform work, and **return** a value to whoever called it.',
      },
      {
        type: 'code',
        code: 'def square(n):\n    return n * n\n\nx = int(input("What\'s x? "))\nprint("x squared is", square(x))',
      },
      {
        type: 'p',
        text: '`n` is a parameter. The value you pass in, like `x`, is an argument. `return` sends a result back to the caller and ends the function immediately.',
      },
      { type: 'h', text: 'Side effects vs. return values' },
      {
        type: 'p',
        text: '`print` has a **side effect**: it writes to the terminal and returns `None`. A function like `square` has no visible effect on its own — its value is returned to the caller. Both are useful; good functions usually do one job clearly.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'print is not return',
        text: 'A function that prints a result but does not return it gives back `None`. `print(square(3))` works only if `square` actually returns the number.',
      },
      { type: 'h', text: 'Scope' },
      {
        type: 'p',
        text: 'Variables created inside a function are **local** to that function. Code outside cannot see them, and a function cannot accidentally overwrite an unrelated variable outside. Pass values in as arguments, and send results out with `return`.',
      },
      {
        type: 'code',
        code: 'def greet(name):\n    message = f"hello, {name}"\n    return message\n\nprint(greet("Ada"))  # message exists only inside greet',
        caption: 'message is local to greet; the returned string is what the caller sees.',
      },
      { type: 'h', text: 'The main pattern' },
      {
        type: 'code',
        code: 'def main():\n    name = input("What\'s your name? ").strip().title()\n    hello(name)\n\ndef hello(to="world"):\n    print(f"hello, {to}")\n\nmain()',
      },
      {
        type: 'p',
        text: '`main` is not magic in Python; it is a convention. Defining a `main` function keeps the program’s flow in one place. The last line calls it. The parameter `to="world"` has a **default value**, used when no argument is supplied.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'CS50P style',
        text: 'CS50P often puts helper functions after main and calls main() at the bottom. Keep function names short, descriptive, and lowercase with underscores.',
      },
    ],
    quiz: [
      {
        id: 'functions-1',
        question: 'What does a function return if it has no `return` statement?',
        options: ['0', 'An empty string', '`None`', 'The last value it printed'],
        answer: 2,
        explanation: 'Python functions return None when they finish without an explicit return value.',
      },
      {
        id: 'functions-2',
        question: 'Why does `hello(to="world")` allow `hello()` to be called with no argument?',
        options: [
          'world is a global variable',
          'to has a default value',
          'hello is a built-in function',
          'Python guesses the argument',
        ],
        answer: 1,
        explanation: 'A default parameter supplies a value when the caller omits that argument.',
      },
    ],
    practice: { file: 'week0/examples/functions.py', label: 'Practice: functions.py' },
    resources: [
      { label: 'Lecture 0 notes', url: NOTES_URL },
      { label: 'Short: Return Values', url: 'https://cs50.harvard.edu/python/shorts/return_values/' },
      { label: 'Short: Side Effects', url: 'https://cs50.harvard.edu/python/shorts/side_effects/' },
    ],
  },
  {
    id: 'pset-briefing',
    week: '0',
    number: '06',
    title: 'Problem Set 0 Briefing',
    shortTitle: 'Problem Set 0 Briefing',
    duration: '5 min',
    summary:
      'See how the five Week 0 problems fit together, how the built-in checks work, and how to submit officially to CS50.',
    blocks: [
      {
        type: 'p',
        text: 'You now know enough Python to solve all five CS50P Week 0 problems. They are short on purpose: each one asks you to combine `input`, string or number operations, and `print`.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Core idea'],
        rows: [
          ['Indoor Voice', '`str.lower()`'],
          ['Playback Speed', '`str.replace()`'],
          ['Making Faces', 'Functions and `str.replace()`'],
          ['Einstein', '`int`, multiplication, `**`'],
          ['Tip Calculator', '`float`, string slicing, returning values'],
        ],
      },
      { type: 'h', text: 'How to work through a problem' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Open the problem from the Problems panel and read the specification twice.',
          'Open the starter file, write a solution, and run it with a few inputs.',
          'Click **Run checks** to compare your program’s behaviour with the expected output.',
          'Fix the first failing check before moving on. Read the expected vs. actual output carefully.',
          'When every check passes, try to explain your code in one sentence. That is the real test.',
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'About official submission',
        text: 'This studio’s checks are local practice checks written for the same behaviour as CS50P. To receive official CS50 credit, submit each file with submit50 through cs50.dev or the CS50 codespace as described on the Problem Set 0 page. The studio does not submit on your behalf.',
      },
      { type: 'h', text: 'The CS50P academic honesty rule' },
      {
        type: 'p',
        text: 'Struggle with the problem before asking for help, and be honest about what you submit. You may discuss ideas with others, but the code you submit must be your own. The official course page is linked below.',
      },
    ],
    quiz: [
      {
        id: 'pset-1',
        question: 'Which helper is most directly useful for Playback Speed?',
        options: ['int()', 'str.replace()', 'def main()', 'float()'],
        answer: 1,
        explanation: 'Playback Speed replaces each space with "...", which is exactly what str.replace() does.',
      },
      {
        id: 'pset-2',
        question: 'What should you do when one check fails but the others pass?',
        options: [
          'Submit anyway',
          'Delete the failing check',
          'Read the expected vs. actual output and fix the first mismatch',
          'Rewrite the whole program from scratch',
        ],
        answer: 2,
        explanation: 'A failing check is useful feedback. Compare expected and actual output to locate the behaviour that differs.',
      },
    ],
    resources: [
      { label: 'Official Problem Set 0', url: PSET_URL },
      { label: 'CS50P course home', url: COURSE_URL },
    ],
  },
  {
    id: 'w2-welcome',
    week: '2',
    number: '00',
    title: 'Welcome to Week 2',
    shortTitle: 'Welcome & Lecture',
    duration: '15 min + lecture',
    summary:
      'Watch Lecture 2 and see how loops, lists, and dictionaries let Python programs repeat work and handle collections of data.',
    lecture: {
      title: 'CS50P — Lecture 2: Loops',
      youtubeId: '-7xg8pGcP6w',
      videoUrl: 'https://video.cs50.io/-7xg8pGcP6w',
      notesUrl: NOTES_URL_2,
      slidesUrl: 'https://cdn.cs50.net/python/2022/x/lectures/2/lecture2.pdf',
      sourceUrl: 'https://cdn.cs50.net/python/2022/x/lectures/2/src2/',
    },
    blocks: [
      {
        type: 'p',
        text: 'In Week 0, programs ran one line after another. This week you will make Python **repeat work** with `while` and `for`, store many values in **lists** and **dictionaries**, and use loops to process them.',
      },
      { type: 'h', text: 'The big ideas' },
      {
        type: 'list',
        items: [
          '**while loops** repeat as long as a condition stays true.',
          '**for loops** visit each item in a sequence, such as a string, list, or range of numbers.',
          '**Lists** store ordered collections you can grow, index, and sort.',
          '**Dictionaries** map keys to values — perfect for lookups and counting.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Three full weeks are now available',
        text: 'Use the week switcher at the top of the Explorer panel to move between Week 0, Week 2, and Week 3.',
      },
      { type: 'h', text: 'Week 2 at a glance' },
      {
        type: 'p',
        text: 'You will finish with five CS50P problems: camelCase, Coke Machine, Just setting up my twttr, Vanity Plates, and Nutrition Facts. Each one is a small program powered by loops or dictionaries.',
      },
      {
        type: 'p',
        text: 'Watch the official lecture below, or jump straight into Lesson 01 if you prefer learning by doing.',
      },
    ],
    quiz: [
      {
        id: 'w2-welcome-1',
        question: 'Which loop is the natural choice when you do not know in advance how many repetitions you need?',
        options: ['A for loop', 'A while loop', 'A function', 'A dictionary'],
        answer: 1,
        explanation: 'A while loop keeps going until its condition becomes false, so it suits repetition that depends on changing state.',
      },
      {
        id: 'w2-welcome-2',
        question: 'What is a dictionary best used for?',
        options: [
          'Repeating a block of code',
          'Mapping keys to values for fast lookups',
          'Catching runtime errors',
          'Storing a single number',
        ],
        answer: 1,
        explanation: 'A dictionary associates keys such as fruit names with values such as calorie counts.',
      },
    ],
    resources: [
      { label: 'CS50P course home', url: COURSE_URL },
      { label: 'Lecture 2 notes', url: NOTES_URL_2 },
      { label: 'Problem Set 2', url: PSET_URL_2 },
    ],
  },
  {
    id: 'w2-while',
    week: '2',
    number: '01',
    title: 'while Loops',
    shortTitle: 'while Loops',
    duration: '10 min',
    summary:
      'Repeat a block as long as a condition stays true — and learn to spot an infinite loop before it happens.',
    blocks: [
      {
        type: 'p',
        text: 'A `while` loop repeats a block of code for as long as a condition is true. Use it when the number of repetitions depends on something that changes while the program runs.',
      },
      {
        type: 'code',
        code: 'i = 3\nwhile i > 0:\n    print(i)\n    i -= 1\nprint("Liftoff!")',
        caption: 'The loop body must move i toward 0 for the condition to become false.',
      },
      {
        type: 'p',
        text: 'Before each pass, Python checks the condition. If it is true, the indented body runs. When the condition becomes false, the loop exits and execution continues after it.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Always change the condition',
        text: 'If nothing inside the loop moves `i` toward zero, the condition stays true forever — an **infinite loop**. Make sure the loop body changes a variable that the condition depends on.',
      },
      { type: 'h', text: 'A validation loop' },
      {
        type: 'code',
        code: 'number = 0\nwhile number <= 0:\n    number = int(input("Positive number: "))\nprint(f"You chose {number}.")',
        caption: 'The loop keeps asking until the user enters something greater than zero.',
      },
      {
        type: 'p',
        text: 'If the user types something that is not an integer, `int()` raises a `ValueError` and the program stops. Next week you will learn how to catch that error and ask again. For now, notice how naturally a loop expresses “keep asking until valid.”',
      },
      { type: 'h', text: 'A boolean flag' },
      {
        type: 'code',
        code: 'keep_going = True\nwhile keep_going:\n    answer = input("Continue? (y/n) ")\n    if answer.lower() == "n":\n        keep_going = False',
        caption: 'A flag variable gives the loop an explicit stopping condition.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Try it',
        text: 'Open the practice file, change the starting count, and run it. Then try removing the line that changes the counter and use the Stop button to escape the infinite loop.',
      },
    ],
    quiz: [
      {
        id: 'w2-while-1',
        question: 'When does a while loop stop?',
        options: ['After exactly ten passes', 'When its condition becomes false', 'When it first prints something', 'When it reaches a return statement outside the loop'],
        answer: 1,
        explanation: 'Python checks the condition before each pass; a false condition ends the loop.',
      },
      {
        id: 'w2-while-2',
        question: 'Which change prevents an infinite loop in `while i > 0: print(i)`?',
        options: ['Printing i twice', 'Changing i inside the loop', 'Wrapping the loop in a function', 'Using a string instead of an integer'],
        answer: 1,
        explanation: 'The condition depends on i, so i must move toward zero inside the loop body.',
      },
    ],
    practice: { file: 'week2/examples/while.py', label: 'Practice: while.py' },
    resources: [
      { label: 'Lecture 2 notes', url: NOTES_URL_2 },
      { label: 'Short: While Loops', url: 'https://cs50.harvard.edu/python/shorts/while_loops/' },
    ],
  },
  {
    id: 'w2-for',
    week: '2',
    number: '02',
    title: 'for Loops & range',
    shortTitle: 'for Loops & range',
    duration: '11 min',
    summary:
      'Iterate over strings, ranges, and other sequences, and use accumulators to build up a result.',
    blocks: [
      {
        type: 'p',
        text: 'A `for` loop visits each item in a sequence one at a time. It is ideal when you know which collection you want to walk through.',
      },
      {
        type: 'code',
        code: 'for letter in "CS50":\n    print(letter)',
        caption: 'A string is a sequence of characters.',
      },
      { type: 'h', text: 'Counting with range' },
      {
        type: 'p',
        text: '`range` produces a sequence of numbers on demand. With one argument it starts at 0 and stops before that number. With two arguments it starts at the first and stops before the second. A third argument sets the step.',
      },
      {
        type: 'table',
        headers: ['Call', 'Numbers produced'],
        rows: [
          ['`range(4)`', '0, 1, 2, 3'],
          ['`range(1, 5)`', '1, 2, 3, 4'],
          ['`range(0, 10, 2)`', '0, 2, 4, 6, 8'],
          ['`range(5, 0, -1)`', '5, 4, 3, 2, 1'],
        ],
      },
      { type: 'h', text: 'Accumulators' },
      {
        type: 'code',
        code: 'total = 0\nfor number in range(1, 5):\n    total += number\nprint(total)  # 10',
        caption: 'Start with an identity value (0 for a sum) and update it on every pass.',
      },
      {
        type: 'p',
        text: 'For output, you can build a string in the same way: start with `result = ""` and append pieces inside the loop. Use `for _ in range(3):` when you need to repeat something a fixed number of times but do not need the index.',
      },
      {
        type: 'code',
        code: 'students = ["Hermione", "Harry", "Ron"]\nfor i, student in enumerate(students, start=1):\n    print(i, student)',
        caption: 'enumerate gives you both the position and the value.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Watch for off-by-one errors',
        text: '`range(1, 5)` stops at 4, not 5. If you need 1 through 5 inclusive, use `range(1, 6)`.',
      },
    ],
    quiz: [
      {
        id: 'w2-for-1',
        question: 'What values does `range(3)` produce?',
        options: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3', '3'],
        answer: 1,
        explanation: 'range(3) starts at 0 and stops before 3, producing 0, 1, 2.',
      },
      {
        id: 'w2-for-2',
        question: 'What does total hold after `total = 0` and then `for n in range(1, 4): total += n`?',
        options: ['6', '10', '4', '0'],
        answer: 0,
        explanation: 'The loop adds 1, 2, and 3, giving 6.',
      },
    ],
    practice: { file: 'week2/examples/for.py', label: 'Practice: for.py' },
    resources: [
      { label: 'Lecture 2 notes', url: NOTES_URL_2 },
      { label: 'Short: For Loops', url: 'https://cs50.harvard.edu/python/shorts/for_loops/' },
    ],
  },
  {
    id: 'w2-lists',
    week: '2',
    number: '03',
    title: 'Lists',
    shortTitle: 'Lists',
    duration: '12 min',
    summary:
      'Store ordered collections of values, update them with methods, and use them to track many items at once.',
    blocks: [
      {
        type: 'p',
        text: 'A **list** stores multiple values in order. Each value has an index starting at 0.',
      },
      {
        type: 'code',
        code: 'codes = ["CS50", "CS51", "CS52"]\nprint(codes[0])      # CS50\nprint(codes[-1])     # CS52\nprint(len(codes))    # 3',
      },
      {
        type: 'p',
        text: 'Use slicing to copy part of a list: `codes[1:3]` gives `["CS51", "CS52"]`, and `codes[:2]` gives the first two items. Check membership with `"CS50" in codes`.',
      },
      { type: 'h', text: 'Lists are mutable' },
      {
        type: 'table',
        headers: ['Operation', 'Effect'],
        rows: [
          ['`codes.append("CS53")`', 'Adds one value to the end'],
          ['`codes.insert(1, "CS49")`', 'Inserts at index 1, shifting items right'],
          ['`codes.remove("CS51")`', 'Removes the first matching value'],
          ['`codes.pop()`', 'Removes and returns the last value'],
          ['`codes.sort()`', 'Sorts the list in place'],
          ['`sorted(codes)`', 'Returns a sorted copy, leaving the original alone'],
        ],
      },
      {
        type: 'p',
        text: 'Unlike strings, lists can be modified in place. That makes them useful for gathering data as a program runs.',
      },
      { type: 'code', code: 'scores = []\nfor i in range(3):\n    scores.append(int(input("Score: ")))\nprint(f"Average: {sum(scores) / len(scores):.2f}")' },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Strings and lists work together',
        text: '`text.split()` breaks a string into a list of words. Loop over that list with `for word in words:` to inspect or transform each piece.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Avoid changing a list while iterating over it',
        text: 'Removing items from a list inside a for loop over that same list can skip elements. Build a new list instead, then assign it when the loop is done.',
      },
    ],
    quiz: [
      {
        id: 'w2-lists-1',
        question: 'What is `codes[0]` when `codes = ["A", "B", "C"]`?',
        options: ['"A"', '"B"', '"C"', '0'],
        answer: 0,
        explanation: 'List indexing starts at 0, so codes[0] is the first item.',
      },
      {
        id: 'w2-lists-2',
        question: 'Which method adds a value to the end of a list?',
        options: ['append', 'add', 'push', 'end'],
        answer: 0,
        explanation: 'list.append(value) adds one value to the end of a list.',
      },
    ],
    practice: { file: 'week2/examples/lists.py', label: 'Practice: lists.py' },
    resources: [
      { label: 'Lecture 2 notes', url: NOTES_URL_2 },
      { label: 'Short: Lists', url: 'https://cs50.harvard.edu/python/shorts/lists/' },
      { label: 'Short: List Methods', url: 'https://cs50.harvard.edu/python/shorts/list_methods/' },
    ],
  },
  {
    id: 'w2-dicts',
    week: '2',
    number: '04',
    title: 'Dictionaries',
    shortTitle: 'Dictionaries',
    duration: '12 min',
    summary:
      'Map keys to values, look them up safely, and count repeated items without writing a long chain of conditionals.',
    blocks: [
      {
        type: 'p',
        text: 'A **dictionary** stores key-value pairs. Instead of looking up an item by numeric position like a list, you look it up by a key such as a word or a name.',
      },
      {
        type: 'code',
        code: 'menu = {"Taco": 3.00, "Burrito": 7.50}\nprint(menu["Taco"])',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Missing keys raise KeyError',
        text: 'Looking up a key that is not in the dictionary raises a `KeyError`. Check with `if key in menu`, or use `menu.get(key)` to get `None` when the key is missing.',
      },
      { type: 'h', text: 'Counting with a dictionary' },
      {
        type: 'code',
        code: 'counts = {}\nfor word in ["red", "blue", "red"]:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)  # {"red": 2, "blue": 1}',
        caption: 'get(word, 0) returns the current count, or 0 the first time a word appears.',
      },
      {
        type: 'table',
        headers: ['Operation', 'What it does'],
        rows: [
          ['`d[key]`', 'Looks up a value; raises KeyError if missing'],
          ['`d.get(key, default)`', 'Returns default instead of raising when missing'],
          ['`d[key] = value`', 'Adds or updates an entry'],
          ['`if key in d:`', 'Checks whether a key exists'],
          ['`for key in d:`', 'Visits every key'],
          ['`for key, value in d.items():`', 'Visits every key-value pair'],
          ['`sorted(d)`', 'Returns the keys in sorted order'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Why dictionaries beat long if-chains',
        text: 'Instead of writing twenty conditionals to look up calories for twenty fruits, store the pairs once in a dictionary and look up the user’s input.',
      },
      {
        type: 'p',
        text: 'Dictionaries are ideal for lookups, counts, and grouping. In Problem Set 2, Vanity Plates is mostly string validation, but Nutrition Facts is a natural dictionary problem.',
      },
    ],
    quiz: [
      {
        id: 'w2-dicts-1',
        question: 'What does `counts.get("cat", 0)` return when "cat" is not a key?',
        options: ['KeyError', 'None', '0', 'An empty string'],
        answer: 2,
        explanation: 'The second argument to get is the default returned when the key is missing.',
      },
      {
        id: 'w2-dicts-2',
        question: 'Which loop prints each key and value of a dictionary d?',
        options: ['`for k in d.values():`', '`for k, v in d.items():`', '`for k, v in d:`', '`for k in d.keys(): print(v)`'],
        answer: 1,
        explanation: 'd.items() yields (key, value) pairs that can be unpacked into two variables.',
      },
    ],
    practice: { file: 'week2/examples/dicts.py', label: 'Practice: dicts.py' },
    resources: [
      { label: 'Lecture 2 notes', url: NOTES_URL_2 },
      { label: 'Short: Dictionaries', url: 'https://cs50.harvard.edu/python/shorts/dictionaries/' },
      { label: 'Short: Dictionary Methods', url: 'https://cs50.harvard.edu/python/shorts/dictionary_methods/' },
    ],
  },
  {
    id: 'w2-patterns',
    week: '2',
    number: '05',
    title: 'Nested Loops & Loop Control',
    shortTitle: 'Nested Loops & Control',
    duration: '11 min',
    summary:
      'Combine loops, steer them with break and continue, and choose the clearest loop for each job.',
    blocks: [
      {
        type: 'p',
        text: 'A loop can contain another loop. The inner loop runs completely for each pass of the outer loop, which makes nested loops useful for grids, tables, and patterns.',
      },
      {
        type: 'code',
        code: 'for row in range(3):\n    for col in range(4):\n        print("#", end="")\n    print()',
        caption: 'The end="" argument stops print from starting a new line between columns.',
      },
      { type: 'h', text: 'break and continue' },
      {
        type: 'code',
        code: 'for n in range(1, 8):\n    if n == 5:\n        break\n    if n % 2 == 0:\n        continue\n    print(n)',
        caption: 'This prints 1, 3, then stops before 5. The even numbers are skipped.',
      },
      {
        type: 'list',
        items: [
          '**break** exits the innermost loop immediately.',
          '**continue** skips the rest of the current pass and starts the next one.',
          'Use them sparingly: often a clear condition is easier to read than a loop with many jumps.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Choose the clearest loop',
        text: 'Use `for` when iterating over a known sequence and `while` when the stopping condition is discovered as you go. Many problems can be written either way — pick the version that reads most naturally.',
      },
      { type: 'h', text: 'Patterns for problem sets' },
      {
        type: 'list',
        items: [
          '**Iterate over text** with `for c in text:` to transform or filter characters.',
          '**Build an output string** by starting with `result = ""` and appending pieces, then print once.',
          '**Look something up** in a dictionary rather than chaining many conditionals.',
          '**Count occurrences** with a dictionary and `.get(key, 0) + 1`.',
          '**Validate repeatedly** with a loop that breaks only when the input passes every check.',
        ],
      },
      {
        type: 'code',
        code: 'word = input("Word: ")\nletters = ""\nfor c in word:\n    if c.isupper():\n        letters += c\nprint(letters)',
        caption: 'Keeping only uppercase letters shows the filter-and-build pattern.',
      },
    ],
    quiz: [
      {
        id: 'w2-patterns-1',
        question: 'What does `break` do?',
        options: ['Skips the rest of the current pass', 'Exits the innermost loop immediately', 'Restarts the loop from the beginning', 'Exits the whole program'],
        answer: 1,
        explanation: 'break leaves the innermost loop; execution continues after the loop.',
      },
      {
        id: 'w2-patterns-2',
        question: 'How many `#` characters does `for row in range(3): for col in range(4): print("#", end="")` print?',
        options: ['7', '12', '3', '4'],
        answer: 1,
        explanation: 'The inner loop prints four hashes for each of three outer passes: 3 × 4 = 12.',
      },
    ],
    practice: { file: 'week2/examples/patterns.py', label: 'Practice: patterns.py' },
    resources: [
      { label: 'Lecture 2 notes', url: NOTES_URL_2 },
      { label: 'Short: List and Dictionary Comprehensions', url: 'https://cs50.harvard.edu/python/shorts/list_dictionary_comprehensions/' },
    ],
  },
  {
    id: 'w2-briefing',
    week: '2',
    number: '06',
    title: 'Problem Set 2 Briefing',
    shortTitle: 'Problem Set 2 Briefing',
    duration: '5 min',
    summary:
      'See how the five Week 2 problems combine loops, lists, and dictionaries — and how to approach each one.',
    blocks: [
      {
        type: 'p',
        text: 'You now have the full Week 2 toolkit: `while`, `for`, `range`, lists, dictionaries, and loop control. The five problems below give each idea a workout.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Core idea'],
        rows: [
          ['camelCase', 'Iterate over characters, detect uppercase letters, and build a new string'],
          ['Coke Machine', 'A while loop that tracks money owed and ignores invalid coins'],
          ['Just setting up my twttr', 'Filter characters while building an output string'],
          ['Vanity Plates', 'Validate a string against several rules using helpers'],
          ['Nutrition Facts', 'Store a lookup table in a dictionary and handle case-insensitivity'],
        ],
      },
      { type: 'h', text: 'How to approach each problem' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Read the specification and write down the exact input and output format.',
          'Write pseudocode in a comment before writing Python.',
          'Build the smallest version that works for one example, then handle edge cases.',
          'Run the built-in checks and compare expected vs. actual output for the first failure.',
          'Explain your finished program in one sentence out loud — if you cannot, simplify it.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Match the output exactly',
        text: 'Coke Machine and Vanity Plates check exact words and capitalization. One extra space or a different word can fail a check even when the logic is right.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'About official submission',
        text: 'These checks are local practice checks. To receive official CS50 credit, submit each file with `submit50` on the official Problem Set 2 page through cs50.dev.',
      },
    ],
    quiz: [
      {
        id: 'w2-briefing-1',
        question: 'Which Week 2 problem is most naturally solved with a dictionary lookup?',
        options: ['camelCase', 'Nutrition Facts', 'Coke Machine', 'twttr'],
        answer: 1,
        explanation: 'Nutrition Facts maps each fruit name to a calorie count.',
      },
      {
        id: 'w2-briefing-2',
        question: 'What must a valid vanity plate’s first two characters be?',
        options: ['Two digits', 'One letter and one digit', 'Two letters', 'Any two alphanumeric characters'],
        answer: 2,
        explanation: 'Massachusetts requires a vanity plate to start with at least two letters.',
      },
    ],
    resources: [
      { label: 'Official Problem Set 2', url: PSET_URL_2 },
      { label: 'Lecture 2 notes', url: NOTES_URL_2 },
      { label: 'CS50P course home', url: COURSE_URL },
    ],
  },
  {
    id: 'w3-welcome',
    week: '3',
    number: '00',
    title: 'Welcome to Week 3',
    shortTitle: 'Welcome & Lecture',
    duration: '15 min + lecture',
    summary:
      'Watch Lecture 3 and learn how to turn crashes into clear, recoverable feedback.',
    lecture: {
      title: 'CS50P — Lecture 3: Exceptions',
      youtubeId: 'LW7g1169v7w',
      videoUrl: 'https://video.cs50.io/LW7g1169v7w',
      notesUrl: NOTES_URL_3,
      slidesUrl: 'https://cdn.cs50.net/python/2022/x/lectures/3/lecture3.pdf',
      sourceUrl: 'https://cdn.cs50.net/python/2022/x/lectures/3/src3/',
    },
    blocks: [
      {
        type: 'p',
        text: 'Programs do not always get the input they expect. This week is about anticipating what can go wrong, detecting errors, and responding in a controlled way instead of crashing with a traceback.',
      },
      { type: 'h', text: 'The big ideas' },
      {
        type: 'list',
        items: [
          '**Read tracebacks** to find the error type and the line that caused it.',
          '**try and except** let you recover from exceptions such as `ValueError` and `ZeroDivisionError`.',
          '**else and pass** help you express the success path and intentional no-ops cleanly.',
          '**raise** lets your own functions report invalid values with a clear message.',
          '**EOFError** signals the end of a stream of input — essential for programs that read until Ctrl+D.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Week 3 is all about robustness',
        text: 'A good program does not just work on the happy path. It handles bad input, explains what went wrong, and asks again instead of crashing.',
      },
      { type: 'h', text: 'Week 3 at a glance' },
      {
        type: 'p',
        text: 'You will finish with four CS50P problems: Fuel Gauge, Felipe’s Taqueria, Grocery List, and Outdated. Every one of them reads user input and must handle invalid or unusual input gracefully.',
      },
      {
        type: 'p',
        text: 'Watch the official lecture below, or jump straight into Lesson 01 if you prefer learning by doing.',
      },
    ],
    quiz: [
      {
        id: 'w3-welcome-1',
        question: 'What is an exception?',
        options: [
          'A syntax mistake in the editor',
          'An error detected while a program is running',
          'A comment you add for debugging',
          'A loop that never ends',
        ],
        answer: 1,
        explanation: 'Exceptions are raised at runtime when Python detects a problem such as invalid input.',
      },
      {
        id: 'w3-welcome-2',
        question: 'What does a traceback tell you?',
        options: [
          'Only the program’s final output',
          'Where an error occurred and the call path that led there',
          'The list of installed libraries',
          'How many lines of code you have written',
        ],
        answer: 1,
        explanation: 'A traceback reports the error type, message, and the chain of calls leading to the failure.',
      },
    ],
    resources: [
      { label: 'CS50P course home', url: COURSE_URL },
      { label: 'Lecture 3 notes', url: NOTES_URL_3 },
      { label: 'Problem Set 3', url: PSET_URL_3 },
    ],
  },
  {
    id: 'w3-debugging',
    week: '3',
    number: '01',
    title: 'Debugging & Tracebacks',
    shortTitle: 'Debugging & Tracebacks',
    duration: '10 min',
    summary:
      'Read Python’s error messages methodically, recognize the common exception types, and debug with a repeatable process.',
    blocks: [
      {
        type: 'p',
        text: 'Bugs are a normal part of programming. A **traceback** is Python’s report of what went wrong. Read it from the bottom up: the last line names the exception and explains the problem, and the lines above show where it happened.',
      },
      {
        type: 'code',
        code: 'x = int(input("What\'s x? "))\nprint("x squared is", x * x)',
        caption: 'If the user types cat, Python raises ValueError: invalid literal for int() with base 10: \'cat\'.',
      },
      { type: 'h', text: 'Common exception types' },
      {
        type: 'table',
        headers: ['Exception', 'Usually means'],
        rows: [
          ['`SyntaxError`', 'Python cannot parse the code — for example, a missing parenthesis or colon'],
          ['`NameError`', 'A variable or function name has not been defined'],
          ['`ValueError`', 'The type is right but the value is wrong, as in `int("cat")`'],
          ['`TypeError`', 'An operation got the wrong type, as in `"5" + 1`'],
          ['`ZeroDivisionError`', 'A division or modulo used zero as the divisor'],
          ['`KeyError`', 'A dictionary lookup used a key that is not present'],
          ['`IndexError`', 'A list or string index is outside its range'],
          ['`EOFError`', '`input()` reached the end of the input stream'],
        ],
      },
      { type: 'h', text: 'A debugging routine' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Reproduce** the failure with the smallest input you can find.',
          '**Read the last line** of the traceback to identify the exception type.',
          '**Locate the line** in your code and check the assumptions it makes.',
          '**Inspect values** with temporary print statements or by reading the code aloud.',
          '**Change one thing** at a time, then rerun. Undo changes that do not help.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Rubber duck debugging',
        text: 'Explain each line of your program out loud to an imaginary listener. The act of saying “this variable holds…” often reveals the wrong assumption immediately.',
      },
      {
        type: 'p',
        text: 'Next, you will learn how to catch the exceptions you expect and keep the program running.',
      },
    ],
    quiz: [
      {
        id: 'w3-debugging-1',
        question: 'Which exception does `int("hello")` raise?',
        options: ['SyntaxError', 'TypeError', 'ValueError', 'NameError'],
        answer: 2,
        explanation: 'The argument is a string (the right type for int), but its contents are not a valid integer: ValueError.',
      },
      {
        id: 'w3-debugging-2',
        question: 'What is the best first step when you see a traceback?',
        options: [
          'Delete the file and start over',
          'Read the last line to identify the exception type',
          'Add more comments',
          'Run the program again without changing anything',
        ],
        answer: 1,
        explanation: 'The last line names the exception and gives the clearest clue about what went wrong.',
      },
    ],
    practice: { file: 'week3/examples/debug.py', label: 'Practice: debug.py' },
    resources: [
      { label: 'Lecture 3 notes', url: NOTES_URL_3 },
      { label: 'Short: Debugging', url: 'https://cs50.harvard.edu/python/shorts/debugging/' },
    ],
  },
  {
    id: 'w3-try',
    week: '3',
    number: '02',
    title: 'try & except',
    shortTitle: 'try & except',
    duration: '12 min',
    summary:
      'Catch exceptions at the point where you can recover, and keep your program running after bad input.',
    blocks: [
      {
        type: 'p',
        text: 'Put risky code in a `try` block. If an exception occurs, Python jumps to the matching `except` block instead of crashing.',
      },
      {
        type: 'code',
        code: 'try:\n    x = int(input("What\'s x? "))\nexcept ValueError:\n    print("x is not an integer")\nelse:\n    print(f"x is {x}")',
        caption: 'The else block runs only when the try block succeeds.',
      },
      {
        type: 'p',
        text: 'Name the exception you expect. You can handle several types separately or together: `except (ValueError, ZeroDivisionError):`. A bare `except:` catches everything, which makes real bugs harder to find.',
      },
      {
        type: 'code',
        code: 'try:\n    x = int(input("What\'s x? "))\n    print(10 / x)\nexcept ValueError:\n    print("Not an integer.")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero.")',
      },
      { type: 'h', text: 'Loop until valid' },
      {
        type: 'code',
        code: 'while True:\n    try:\n        x = int(input("What\'s x? "))\n        break\n    except ValueError:\n        print("That\'s not an integer. Try again.")',
        caption: 'break leaves the loop only after a valid value has been read.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Don’t hide bugs',
        text: '`except Exception:` catches almost everything, including typos in your own code. Catch the specific exception you can recover from, and let unexpected errors show their traceback.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Try it',
        text: 'Open the practice file and run it with both valid and invalid input. Notice that Python never reaches the line after an exception unless you catch it.',
      },
    ],
    quiz: [
      {
        id: 'w3-try-1',
        question: 'Which block runs only when the try block finishes without an exception?',
        options: ['except', 'finally', 'else', 'break'],
        answer: 2,
        explanation: 'else is optional and runs when the try suite completes successfully.',
      },
      {
        id: 'w3-try-2',
        question: 'What happens if an exception occurs and no matching except block exists?',
        options: [
          'Python silently ignores it',
          'Python prints a traceback and stops that part of the program',
          'Python restarts the try block',
          'Python converts it to a return value',
        ],
        answer: 1,
        explanation: 'An uncaught exception propagates up and, if nothing handles it, prints a traceback and terminates.',
      },
    ],
    practice: { file: 'week3/examples/try.py', label: 'Practice: try.py' },
    resources: [
      { label: 'Lecture 3 notes', url: NOTES_URL_3 },
      { label: 'Short: Handling Exceptions', url: 'https://cs50.harvard.edu/python/shorts/handling_exceptions/' },
    ],
  },
  {
    id: 'w3-else-pass',
    week: '3',
    number: '03',
    title: 'else, pass & Robust Input',
    shortTitle: 'else, pass & Validation',
    duration: '10 min',
    summary:
      'Use else and pass deliberately, separate parsing from checking, and design helpers that keep asking until input is valid.',
    blocks: [
      {
        type: 'p',
        text: 'A robust input helper usually does two different jobs: **parse** the text into a Python value, then **validate** that value. Parsing can raise exceptions; validation is ordinary logic.',
      },
      {
        type: 'code',
        code: 'def get_age():\n    while True:\n        try:\n            age = int(input("Age: "))\n        except ValueError:\n            print("Whole number, please.")\n            continue\n        if 0 <= age <= 120:\n            return age\n        print("Age must be between 0 and 120.")',
        caption: 'The try block only parses. The range check happens after parsing succeeds.',
      },
      {
        type: 'p',
        text: 'In an `except` block, `pass` means “do nothing.” It is a placeholder when Python requires a statement, and it can be useful when you want to silently retry. `else` runs only when no exception occurred, keeping the success path separate from error handling.',
      },
      {
        type: 'code',
        code: 'try:\n    n = int(input("Number: "))\nexcept ValueError:\n    pass\nelse:\n    print(f"Double is {n * 2}")',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Prefer continue for retry loops',
        text: 'Inside a `while True` loop, putting `continue` after a handled error makes it explicit that the loop asks again. Keep the success path below, unindented and easy to read.',
      },
      { type: 'h', text: 'End of input is an exception too' },
      {
        type: 'p',
        text: 'Programs that read an unknown number of lines use `input()` until the input stream ends. Python signals that end by raising `EOFError` — catching it is how programs detect Ctrl+D.',
      },
      {
        type: 'code',
        code: 'items = []\nwhile True:\n    try:\n        items.append(input("Item: "))\n    except EOFError:\n        break',
        caption: 'In this studio’s terminal, press the EOF button while the program runs to end input.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Silent pass can hide mistakes',
        text: 'Only use `except ValueError: pass` when retrying is exactly what you want. If the user deserves feedback, print a short message inside the except block.',
      },
    ],
    quiz: [
      {
        id: 'w3-else-pass-1',
        question: 'What does `pass` do?',
        options: ['Stops the program', 'Does nothing and acts as a placeholder statement', 'Skips to the next loop iteration', 'Raises a ValueError'],
        answer: 1,
        explanation: 'pass is a no-op statement used where Python’s syntax requires something.',
      },
      {
        id: 'w3-else-pass-2',
        question: 'Why validate a range after converting input with int()?',
        options: [
          'int() already checks every possible range',
          'Parsing can fail, and a valid integer can still be out of range',
          'It prevents SyntaxError',
          'It makes the loop run faster',
        ],
        answer: 1,
        explanation: 'int("999") succeeds, but 999 may still be outside the range your program accepts.',
      },
    ],
    practice: { file: 'week3/examples/robust.py', label: 'Practice: robust.py' },
    resources: [
      { label: 'Lecture 3 notes', url: NOTES_URL_3 },
      { label: 'Short: Handling Exceptions', url: 'https://cs50.harvard.edu/python/shorts/handling_exceptions/' },
    ],
  },
  {
    id: 'w3-raise',
    week: '3',
    number: '04',
    title: 'Raising Exceptions',
    shortTitle: 'Raising Exceptions',
    duration: '10 min',
    summary:
      'Signal errors from your own functions with raise, choose useful messages, and understand raise vs. return.',
    blocks: [
      {
        type: 'p',
        text: 'Catching errors is only half the job. Sometimes your own function should report that a value is invalid. Use `raise` with an exception type and a helpful message.',
      },
      {
        type: 'code',
        code: 'def square(n):\n    if n < 0:\n        raise ValueError("n must be non-negative")\n    return n * n',
        caption: 'The function refuses to continue when its contract is violated.',
      },
      {
        type: 'p',
        text: 'The caller can catch the exception and recover, or let it propagate and stop the program.',
      },
      {
        type: 'code',
        code: 'try:\n    print(square(-3))\nexcept ValueError as error:\n    print(f"Could not square: {error}")',
      },
      { type: 'h', text: 'raise vs. return None' },
      {
        type: 'table',
        headers: ['Mechanism', 'Meaning', 'Example'],
        rows: [
          ['`raise`', 'Something went wrong and the result is invalid', 'A negative number passed to `square`'],
          ['`return None`', 'The absence of a value is a normal outcome', 'A dictionary lookup that finds no key'],
          ['`print(...)`', 'A side effect for a person to read', 'Showing a status message'],
        ],
      },
      {
        type: 'p',
        text: 'A function that returns `None` for invalid input forces every caller to remember to check. Raising makes failure impossible to ignore accidentally.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Use the built-in exception types',
        text: '`ValueError` fits a correct type with a bad value, `TypeError` fits the wrong type, and `ZeroDivisionError` fits the arithmetic case. Prefer a specific built-in type over raising generic `Exception`.',
      },
      {
        type: 'code',
        code: 'def get_positive_int():\n    n = int(input("Positive integer: "))\n    if n <= 0:\n        raise ValueError("number must be positive")\n    return n',
        caption: 'The caller can decide whether to retry, report, or exit.',
      },
    ],
    quiz: [
      {
        id: 'w3-raise-1',
        question: 'What does `raise ValueError("bad input")` do?',
        options: [
          'Returns None to the caller',
          'Immediately stops the current function and propagates an error',
          'Prints the message and continues normally',
          'Restarts the nearest loop',
        ],
        answer: 1,
        explanation: 'raise interrupts normal execution and sends the exception to the caller.',
      },
      {
        id: 'w3-raise-2',
        question: 'Why prefer raising ValueError over returning None when a function cannot compute a result?',
        options: [
          'It uses less memory',
          'It makes the failure impossible for the caller to ignore accidentally',
          'It runs faster',
          'It avoids tracebacks entirely',
        ],
        answer: 1,
        explanation: 'An uncaught exception stops execution; a returned None can slip through unchecked.',
      },
    ],
    practice: { file: 'week3/examples/raise.py', label: 'Practice: raise.py' },
    resources: [
      { label: 'Lecture 3 notes', url: NOTES_URL_3 },
      { label: 'Short: Raising Exceptions', url: 'https://cs50.harvard.edu/python/shorts/raising_exceptions/' },
    ],
  },
  {
    id: 'w3-patterns',
    week: '3',
    number: '05',
    title: 'Patterns for Robust Programs',
    shortTitle: 'Robust Program Patterns',
    duration: '11 min',
    summary:
      'Handle end-of-file, parse structured text, validate ranges, and structure programs that keep asking until input is valid.',
    blocks: [
      {
        type: 'p',
        text: 'Many CS50P problems follow the same rhythm: **ask, parse, validate, act**. Exceptions handle the parse step; ordinary `if` checks handle ranges and business rules.',
      },
      { type: 'h', text: 'Read until the end of input' },
      {
        type: 'p',
        text: 'Menus and shopping lists do not know how many items a user will enter. Loop with `input()` inside a `try` and catch `EOFError` to stop cleanly. This works for Felipe’s Taqueria and Grocery List.',
      },
      {
        type: 'code',
        code: 'items = []\nwhile True:\n    try:\n        item = input("Item: ")\n    except EOFError:\n        break\n    items.append(item.title())\nfor item in items:\n    print(item)',
      },
      { type: 'h', text: 'Parse structured text in a validation loop' },
      {
        type: 'code',
        code: 'def get_fraction():\n    while True:\n        try:\n            numerator, denominator = input("Fraction: ").split("/")\n            numerator, denominator = int(numerator), int(denominator)\n            if numerator < 0 or denominator <= 0 or numerator > denominator:\n                continue\n            return numerator, denominator\n        except ValueError:\n            continue',
        caption: 'The loop retries after a parse error and also after a range error.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'A cheap way to validate text',
        text: '`str.isdigit()` checks whether a non-empty string contains only digits. It is handy when input must be a whole number — but remember that `int()` with try/except is still needed to handle overflow or negative signs.',
      },
      { type: 'h', text: 'Design checklist' },
      {
        type: 'list',
        items: [
          'Give each function one clear job.',
          'Catch only the exceptions you expect and can recover from.',
          'Keep parsing separate from range validation.',
          'Test edge cases: zero, negative numbers, empty input, uppercase text, and too few or too many parts.',
          'Read the expected output format one more time before submitting.',
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Working with EOF in this studio',
        text: 'When running a program interactively that reads until end-of-input, press the **EOF** button in the terminal input bar. The built-in checks feed the entire input automatically, including end-of-file.',
      },
    ],
    quiz: [
      {
        id: 'w3-patterns-1',
        question: 'Which exception signals that `input()` reached the end of the input stream?',
        options: ['ValueError', 'EOFError', 'StopIteration', 'KeyError'],
        answer: 1,
        explanation: 'input() raises EOFError when there is no more input to read.',
      },
      {
        id: 'w3-patterns-2',
        question: 'In a validation loop, what does `continue` do after a failed parse?',
        options: [
          'Ends the program',
          'Jumps to the next iteration and asks again',
          'Skips validation and returns',
          'Prints a traceback',
        ],
        answer: 1,
        explanation: 'continue starts the next pass of the loop, prompting the user again.',
      },
    ],
    practice: { file: 'week3/examples/patterns.py', label: 'Practice: patterns.py' },
    resources: [
      { label: 'Lecture 3 notes', url: NOTES_URL_3 },
      { label: 'Short: Raising Exceptions', url: 'https://cs50.harvard.edu/python/shorts/raising_exceptions/' },
    ],
  },
  {
    id: 'w3-briefing',
    week: '3',
    number: '06',
    title: 'Problem Set 3 Briefing',
    shortTitle: 'Problem Set 3 Briefing',
    duration: '5 min',
    summary:
      'Review the Week 3 problem set: Fuel Gauge, Felipe’s Taqueria, Grocery List, and Outdated.',
    blocks: [
      {
        type: 'p',
        text: 'Week 3 brings together everything you have learned: loops, dictionaries, lists, functions, and now exceptions. Each of the four problems asks you to keep a program alive when input is imperfect.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Core idea'],
        rows: [
          ['Fuel Gauge', 'Parse a fraction with try/except, validate its range, and map the percentage to E, F, or a percent'],
          ['Felipe’s Taqueria', 'Use a dictionary menu, catch EOFError, and print a running total'],
          ['Grocery List', 'Count items in a dictionary, catch EOFError, and print sorted uppercase counts'],
          ['Outdated', 'Accept two date formats, validate each part, and format the result as YYYY-MM-DD'],
        ],
      },
      { type: 'h', text: 'Before you start' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Read the whole specification and underline every rule the input must satisfy.',
          'Write your input loop first: prompt → parse → validate → retry.',
          'Run the checks early, even when only the simplest case works.',
          'When a check fails, compare expected and actual output character by character.',
          'Try extra inputs of your own, especially invalid ones and uppercase variants.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Use the EOF button',
        text: 'Felipe’s Taqueria and Grocery List finish when they receive end-of-input. In this studio, run the program, type your items, then click **EOF** in the terminal input bar. The checks handle EOF for you.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'About official submission',
        text: 'These checks are local practice checks. To receive official CS50 credit, submit each file with `submit50` on the official Problem Set 3 page through cs50.dev.',
      },
    ],
    quiz: [
      {
        id: 'w3-briefing-1',
        question: 'Which two Week 3 problems depend on catching EOFError?',
        options: [
          'Fuel Gauge and Outdated',
          'Felipe’s Taqueria and Grocery List',
          'Fuel Gauge and Grocery List',
          'Outdated and Felipe’s Taqueria',
        ],
        answer: 1,
        explanation: 'Both the taqueria order and the grocery list read items until the user ends input.',
      },
      {
        id: 'w3-briefing-2',
        question: 'What should Outdated do when the user types an invalid date?',
        options: [
          'Print Invalid and exit',
          'Use today’s date',
          'Prompt the user again',
          'Convert it as best it can',
        ],
        answer: 2,
        explanation: 'Outdated keeps asking until the user provides a valid date in one of the two formats.',
      },
    ],
    resources: [
      { label: 'Official Problem Set 3', url: PSET_URL_3 },
      { label: 'Lecture 3 notes', url: NOTES_URL_3 },
      { label: 'CS50P course home', url: COURSE_URL },
    ],
  },
];

export const LESSONS: Lesson[] = [...CORE_LESSONS, ...REST_LESSONS];

export const UPCOMING_WEEKS = [
  { number: '01', title: 'Conditionals', blurb: 'Branches, boolean expressions, and if / elif / else.' },
  { number: '04', title: 'Libraries', blurb: 'The standard library, APIs, and third-party packages.' },
  { number: '05', title: 'Unit Tests', blurb: 'pytest and thinking about edge cases.' },
  { number: '06', title: 'File I/O', blurb: 'Read and write files, CSV data, and images.' },
  { number: '07', title: 'Regular Expressions', blurb: 'Pattern matching and input validation.' },
  { number: '08', title: 'Object-Oriented Programming', blurb: 'Classes, objects, methods, and properties.' },
  { number: '09', title: 'Et Cetera', blurb: 'Where to go next and the final project.' },
];

export const SHORTS = [
  {
    week: '0',
    title: 'Visual Studio Code for CS50',
    blurb: 'A tour of the editor, file explorer, and terminal you will use throughout the course.',
    url: 'https://cs50.harvard.edu/python/shorts/visual_studio_code_for_cs50/',
  },
  {
    week: '0',
    title: 'Functions',
    blurb: 'What functions are, how to call them, and how arguments work.',
    url: 'https://cs50.harvard.edu/python/shorts/functions/',
  },
  {
    week: '0',
    title: 'Variables',
    blurb: 'Storing values, choosing names, and using variables in expressions.',
    url: 'https://cs50.harvard.edu/python/shorts/variables/',
  },
  {
    week: '0',
    title: 'Return Values',
    blurb: 'How functions send results back and why return differs from print.',
    url: 'https://cs50.harvard.edu/python/shorts/return_values/',
  },
  {
    week: '0',
    title: 'Side Effects',
    blurb: 'When a function changes something visible, such as writing to the terminal.',
    url: 'https://cs50.harvard.edu/python/shorts/side_effects/',
  },
  {
    week: '2',
    title: 'Dictionaries',
    blurb: 'Keys, values, lookups, and why dictionaries are more than lists with labels.',
    url: 'https://cs50.harvard.edu/python/shorts/dictionaries/',
  },
  {
    week: '2',
    title: 'Dictionary Methods',
    blurb: 'get, keys, values, items, and other tools for working with dictionaries.',
    url: 'https://cs50.harvard.edu/python/shorts/dictionary_methods/',
  },
  {
    week: '2',
    title: 'For Loops',
    blurb: 'Iterating over strings, lists, dictionaries, and ranges.',
    url: 'https://cs50.harvard.edu/python/shorts/for_loops/',
  },
  {
    week: '2',
    title: 'Lists',
    blurb: 'Creating lists, indexing them, and looping through their values.',
    url: 'https://cs50.harvard.edu/python/shorts/lists/',
  },
  {
    week: '2',
    title: 'List Methods',
    blurb: 'append, insert, remove, pop, sort, and more.',
    url: 'https://cs50.harvard.edu/python/shorts/list_methods/',
  },
  {
    week: '2',
    title: 'String Slicing',
    blurb: 'Extracting substrings with start, stop, and step indices.',
    url: 'https://cs50.harvard.edu/python/shorts/string_slicing/',
  },
  {
    week: '2',
    title: 'While Loops',
    blurb: 'Repeating code until a condition becomes false.',
    url: 'https://cs50.harvard.edu/python/shorts/while_loops/',
  },
  {
    week: '2',
    title: 'Tuples',
    blurb: 'Immutable sequences and when they are useful.',
    url: 'https://cs50.harvard.edu/python/shorts/tuples/',
  },
  {
    week: '2',
    title: 'String Methods',
    blurb: 'A tour of common methods for cleaning and transforming text.',
    url: 'https://cs50.harvard.edu/python/shorts/string_methods/',
  },
  {
    week: '2',
    title: 'List and Dictionary Comprehensions',
    blurb: 'Compact ways to build lists and dictionaries from existing sequences.',
    url: 'https://cs50.harvard.edu/python/shorts/list_dictionary_comprehensions/',
  },
  {
    week: '3',
    title: 'Debugging',
    blurb: 'Reading tracebacks and tracking down bugs systematically.',
    url: 'https://cs50.harvard.edu/python/shorts/debugging/',
  },
  {
    week: '3',
    title: 'Handling Exceptions',
    blurb: 'Using try and except to recover from runtime errors.',
    url: 'https://cs50.harvard.edu/python/shorts/handling_exceptions/',
  },
  {
    week: '3',
    title: 'Raising Exceptions',
    blurb: 'Signalling invalid values with raise and meaningful messages.',
    url: 'https://cs50.harvard.edu/python/shorts/raising_exceptions/',
  },
  {
    week: '1',
    title: 'Conditionals',
    blurb: 'if, elif, else, and how Python chooses a branch.',
    url: 'https://cs50.harvard.edu/python/shorts/conditionals/',
  },
  {
    week: '1',
    title: 'Boolean Expressions',
    blurb: 'Comparisons, truthiness, and and / or / not.',
    url: 'https://cs50.harvard.edu/python/shorts/boolean_expressions/',
  },
  {
    week: '4',
    title: 'API Calls',
    blurb: 'Calling a web API, reading JSON, and handling errors.',
    url: 'https://cs50.harvard.edu/python/shorts/api_calls/',
  },
  {
    week: '4',
    title: 'random',
    blurb: 'Choice, randint, shuffle, and reproducible randomness.',
    url: 'https://cs50.harvard.edu/python/shorts/random/',
  },
  {
    week: '4',
    title: 'Creating Modules and Packages',
    blurb: 'Organising reusable code beyond a single file.',
    url: 'https://cs50.harvard.edu/python/shorts/creating_modules_packages/',
  },
  {
    week: '5',
    title: 'pytest',
    blurb: 'Writing, discovering, and running tests with pytest.',
    url: 'https://cs50.harvard.edu/python/shorts/pytest/',
  },
  {
    week: '5',
    title: 'Style',
    blurb: 'Readable naming, spacing, and structure for clean code.',
    url: 'https://cs50.harvard.edu/python/shorts/style/',
  },
  {
    week: '6',
    title: 'Reading and Writing Files',
    blurb: 'Opening text files and writing results back to disk.',
    url: 'https://cs50.harvard.edu/python/shorts/reading_writing_files/',
  },
  {
    week: '6',
    title: 'Reading and Writing CSVs',
    blurb: 'Using the csv module to reach tabular data safely.',
    url: 'https://cs50.harvard.edu/python/shorts/reading_and_writing_csvs/',
  },
  {
    week: '6',
    title: 'Pillow',
    blurb: 'Opening, resizing, and saving images with PIL.',
    url: 'https://cs50.harvard.edu/python/shorts/pillow/',
  },
  {
    week: '7',
    title: 'Capture Groups',
    blurb: 'Pulling structured pieces out of a regex match.',
    url: 'https://cs50.harvard.edu/python/shorts/capture_groups/',
  },
  {
    week: '8',
    title: 'Classes',
    blurb: 'Blueprints, instances, and the __init__ method.',
    url: 'https://cs50.harvard.edu/python/shorts/classes/',
  },
  {
    week: '8',
    title: 'Instance Methods',
    blurb: 'Methods that work with a particular object’s data.',
    url: 'https://cs50.harvard.edu/python/shorts/instance_methods/',
  },
  {
    week: '8',
    title: 'Instance Variables',
    blurb: 'Storing independent state on each object.',
    url: 'https://cs50.harvard.edu/python/shorts/instance_variables/',
  },
  {
    week: '8',
    title: 'Class Methods and Class Variables',
    blurb: 'Data and methods shared by the whole class.',
    url: 'https://cs50.harvard.edu/python/shorts/class_methods_class_variables/',
  },
  {
    week: '9',
    title: 'Recursion',
    blurb: 'Functions that call themselves to solve smaller problems.',
    url: 'https://cs50.harvard.edu/python/shorts/recursion/',
  },
];

export const OFFICIAL_LINKS = [
  { label: 'CS50P course home', url: COURSE_URL },
  { label: 'Lecture 0 notes', url: NOTES_URL },
  { label: 'Official lecture video', url: VIDEO_URL },
  { label: 'Problem Set 0', url: PSET_URL },
  { label: 'Lecture 2 notes', url: NOTES_URL_2 },
  { label: 'Problem Set 2', url: PSET_URL_2 },
  { label: 'Lecture 3 notes', url: NOTES_URL_3 },
  { label: 'Problem Set 3', url: PSET_URL_3 },
  { label: 'CS50P syllabus', url: 'https://cs50.harvard.edu/python/syllabus/' },
];

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

export function lessonTabTitle(lesson: Lesson): string {
  return `${lesson.number} · ${lesson.shortTitle}`;
}
