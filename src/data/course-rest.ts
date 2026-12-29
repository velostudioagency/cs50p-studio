import type { LectureInfo, Lesson, LessonBlock, QuizQuestion } from './course';

const COURSE_HOME = 'https://cs50.harvard.edu/python/';
const notes = (week: string) => `https://cs50.harvard.edu/python/notes/${week}/`;
const pset = (week: string) => `https://cs50.harvard.edu/python/psets/${week}/`;
const video = (id: string) => `https://video.cs50.io/${id}`;
const slides = (week: string) => `https://cdn.cs50.net/python/2022/x/lectures/${week}/lecture${week}.pdf`;
const source = (week: string) => `https://cdn.cs50.net/python/2022/x/lectures/${week}/src${week}/`;

function lecture(week: string, title: string, youtubeId: string): LectureInfo {
  return {
    title,
    youtubeId,
    videoUrl: video(youtubeId),
    notesUrl: notes(week),
    slidesUrl: slides(week),
    sourceUrl: source(week),
  };
}

function q(
  id: string,
  question: string,
  options: string[],
  answer: number,
  explanation: string,
): QuizQuestion {
  return { id, question, options, answer, explanation };
}

interface LessonOptions {
  practice?: { file: string; label: string };
  lecture?: LectureInfo;
  resources?: Array<{ label: string; url: string }>;
}

function lesson(
  week: string,
  number: string,
  slug: string,
  title: string,
  shortTitle: string,
  duration: string,
  summary: string,
  blocks: LessonBlock[],
  quiz: QuizQuestion[],
  options: LessonOptions = {},
): Lesson {
  return {
    id: `w${week}-${slug}`,
    week,
    number,
    title,
    shortTitle,
    duration,
    summary,
    blocks,
    quiz,
    practice: options.practice,
    lecture: options.lecture,
    resources: options.resources ?? [
      { label: `Lecture ${week} notes`, url: notes(week) },
      { label: `Official Problem Set ${week}`, url: pset(week) },
      { label: 'CS50P course home', url: COURSE_HOME },
    ],
  };
}

export const REST_LESSONS: Lesson[] = [
  // ------------------------------------------------------------ Week 1
  lesson(
    '1',
    '00',
    'welcome',
    'Welcome to Week 1',
    'Welcome & Lecture',
    '15 min + lecture',
    'Give your programs a brain: compare values, branch on conditions, and watch the official Lecture 1 on Conditionals.',
    [
      {
        type: 'p',
        text: 'Week 0 made your programs **do** things. Week 1 makes them **decide**. A conditional lets a program take a different path depending on the data it receives.',
      },
      {
        type: 'code',
        code: 'score = int(input("Score: "))\nif score >= 90:\n    print("Grade: A")\nelse:\n    print("Keep going")',
        caption: 'The indented print only runs when the condition is true.',
      },
      {
        type: 'p',
        text: 'Conditionals are built from **boolean expressions** — questions whose answer is `True` or `False`. You will use comparisons, `and`, `or`, `not`, `elif`, `match`, and a little careful validation.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Watch, then practice',
        text: 'The official lecture below is the full CS50P treatment. The next five lessons break it into small steps, each with a runnable practice file.',
      },
    ],
    [
      q(
        'w1-welcome-1',
        'What is a boolean expression?',
        [
          'A string that contains the word true',
          'An expression that evaluates to True or False',
          'A number that can only be 0 or 1',
          'A function that prints a value',
        ],
        1,
        'Boolean expressions ask a yes/no question and produce either True or False.',
      ),
      q(
        'w1-welcome-2',
        'Which operator checks whether two values are equal?',
        ['=', '==', '!=', '=>'],
        1,
        'A single = assigns a value. Two equals signs == compare two values.',
      ),
    ],
    {
      lecture: lecture('1', 'CS50P — Lecture 1: Conditionals', '_b6NgY_pMdw'),
      resources: [
        { label: 'Lecture 1 notes', url: notes('1') },
        { label: 'Official Problem Set 1', url: pset('1') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),
  lesson(
    '1',
    '01',
    'if',
    'if & Comparisons',
    'if & Comparisons',
    '10 min',
    'Ask Python a question with if, compare values with ==, !=, and inequalities, and branch on the answer.',
    [
      {
        type: 'p',
        text: 'An `if` statement evaluates a condition. If it is `True`, Python runs the indented block; if it is `False`, it skips that block.',
      },
      {
        type: 'code',
        code: 'x = int(input("What is x? "))\ny = int(input("What is y? "))\n\nif x < y:\n    print("x is less than y")\nif x == y:\n    print("x is equal to y")',
      },
      { type: 'h', text: 'Comparison operators' },
      {
        type: 'table',
        headers: ['Operator', 'Question', 'Example'],
        rows: [
          ['==', 'Are these equal?', '3 == 3 → True'],
          ['!=', 'Are these different?', '3 != 4 → True'],
          ['<', 'Is the left smaller?', '3 < 4 → True'],
          ['<=', 'Smaller or equal?', '4 <= 4 → True'],
          ['>', 'Is the left larger?', '5 > 4 → True'],
          ['>=', 'Larger or equal?', '5 >= 5 → True'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: '= is not ==',
        text: '`=` assigns a value. `==` asks whether two values are equal. Python will accept `if x = 1` only as a syntax error — expect a red traceback.',
      },
    ],
    [
      q(
        'w1-if-1',
        'What does 7 <= 7 evaluate to?',
        ['False', 'True', '7', 'An error'],
        1,
        'The <= operator includes equality, so 7 <= 7 is True.',
      ),
      q(
        'w1-if-2',
        'What does the indentation in an if block mean?',
        ['It is only cosmetic', 'It marks the lines that belong to the if', 'It makes the code faster', 'It comments out the lines'],
        1,
        'Python uses indentation to know which statements are controlled by the condition.',
      ),
    ],
    { practice: { file: 'week1/examples/compare.py', label: 'Compare two numbers' } },
  ),
  lesson(
    '1',
    '02',
    'elif',
    'elif, else & Logic',
    'elif, else & Logic',
    '11 min',
    'Chain multiple outcomes with elif/else and combine conditions with and, or, and not.',
    [
      {
        type: 'p',
        text: 'When there are more than two possibilities, use `elif` to check the next condition and `else` for the final fallback. Python checks the chain from top to bottom and runs only the first matching branch.',
      },
      {
        type: 'code',
        code: 'score = int(input("Score: "))\n\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelif score >= 70:\n    grade = "C"\nelse:\n    grade = "F"\n\nprint(f"Grade: {grade}")',
      },
      { type: 'h', text: 'Combining questions' },
      {
        type: 'table',
        headers: ['Expression', 'True when'],
        rows: [
          ['a and b', 'both sides are true'],
          ['a or b', 'at least one side is true'],
          ['not a', 'a is false'],
        ],
      },
      {
        type: 'code',
        code: 'temperature = int(input("Temperature: "))\nif temperature > 20 and temperature < 30:\n    print("Nice day!")\nelse:\n    print("Stay indoors")',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Range checks',
        text: 'Python lets you chain comparisons: `20 < temperature < 30` means the same thing and reads more naturally.',
      },
    ],
    [
      q(
        'w1-elif-1',
        'If score is 85, which grade branch runs in the example?',
        ['A', 'B', 'C', 'F'],
        1,
        'score >= 90 is false, then score >= 80 is true, so grade becomes B.',
      ),
      q(
        'w1-elif-2',
        'What is the value of True or False?',
        ['True', 'False', 'None', 'An error'],
        0,
        'or needs at least one true side, and the left side is already True.',
      ),
    ],
    { practice: { file: 'week1/examples/grades.py', label: 'Try the grade chain' } },
  ),
  lesson(
    '1',
    '03',
    'match',
    'match & Membership',
    'match & Membership',
    '11 min',
    'Use Python’s match statement for many-way choices, plus in for clean membership tests.',
    [
      {
        type: 'p',
        text: 'When you compare one value against several fixed possibilities, `match` can be cleaner than a long `elif` chain.',
      },
      {
        type: 'code',
        code: 'command = input("Command: ").strip().lower()\n\nmatch command:\n    case "start" | "go":\n        print("Starting...")\n    case "stop" | "quit":\n        print("Stopping...")\n    case _:\n        print("Unknown command")',
      },
      {
        type: 'p',
        text: 'The underscore `_` is the wildcard that matches anything — like the final `else`. Vertical bars `|` combine patterns.',
      },
      { type: 'h', text: 'Membership with in' },
      {
        type: 'code',
        code: 'weekday = input("Day: ").strip().lower()\nif weekday in ["saturday", "sunday"]:\n    print("Weekend")\nelse:\n    print("Weekday")',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Keep conditions exhaustive',
        text: 'If no case matches and you have no wildcard, nothing happens. For interactive programs, a final `case _:` is usually a good idea.',
      },
    ],
    [
      q(
        'w1-match-1',
        'Which pattern matches any value in a match statement?',
        ['*', '_', 'any', 'else'],
        1,
        'The underscore is the wildcard pattern.',
      ),
      q(
        'w1-match-2',
        'Why use .strip().lower() on input before matching?',
        ['To make the program slower', 'To accept differences in spacing and capitalisation', 'To convert the input to a number', 'To remove punctuation'],
        1,
        'Normalising input makes comparisons more forgiving.',
      ),
    ],
    { practice: { file: 'week1/examples/match.py', label: 'Try match and membership' } },
  ),
  lesson(
    '1',
    '04',
    'validation',
    'Clean Input & Guard Clauses',
    'Clean Input & Guards',
    '12 min',
    'Validate user input, normalise it, and keep branching flat with early returns and guard clauses.',
    [
      {
        type: 'p',
        text: 'Real input is messy: capitals, spaces, missing pieces. Clean the data first, then validate it. A **guard clause** checks for an invalid case early and leaves the function, keeping the main path easy to read.',
      },
      {
        type: 'code',
        code: 'def main():\n    answer = input("Answer: ").strip().lower()\n    if answer in ["42", "forty-two", "forty two"]:\n        print("Yes")\n    else:\n        print("No")\n\n\nmain()',
      },
      { type: 'h', text: 'A guard clause' },
      {
        type: 'code',
        code: 'def positive(n):\n    if n <= 0:\n        return None\n    return n\n\n\nprint(positive(5))   # 5\nprint(positive(-2))  # None',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Validate early',
        text: 'If a value is invalid, reject it near the top of the function. Then the rest of the code can assume it is valid.',
      },
      {
        type: 'code',
        code: 'extension = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""\nif extension in {"gif", "jpg", "jpeg", "png"}:\n    print("image")',
        caption: 'Normalising before checking is usually simpler than handling every spelling.',
      },
    ],
    [
      q(
        'w1-validation-1',
        'Why .strip() the user’s input before comparing it?',
        ['To turn it into an int', 'To remove leading and trailing whitespace', 'To reverse the text', 'To display it in uppercase'],
        1,
        'strip() returns a copy without surrounding whitespace, so " 42 " becomes "42".',
      ),
      q(
        'w1-validation-2',
        'What is the goal of a guard clause?',
        ['Make functions longer', 'Handle invalid cases early and keep the main path clear', 'Avoid using if statements', 'Remove the need to test input'],
        1,
        'Guards return early for invalid input so the rest of the function stays easy to follow.',
      ),
    ],
    { practice: { file: 'week1/examples/validation.py', label: 'Try cleaning input' } },
  ),
  lesson(
    '1',
    '05',
    'style',
    'Style & Readable Decisions',
    'Style & Readability',
    '10 min',
    'Write conditions that humans can read: clear names, small functions, early returns, and PEP 8 indentation.',
    [
      {
        type: 'p',
        text: 'Senior engineers judge code by how easy it is to change. Small functions and expressive names make conditionals self-explanatory.',
      },
      {
        type: 'code',
        code: 'def is_weekend(day: str) -> bool:\n    return day in {"saturday", "sunday"}\n\n\ndef can_sleep_in(day: str) -> bool:\n    return is_weekend(day.lower())',
      },
      {
        type: 'p',
        text: 'Rather than nesting three levels deep, name the intermediate idea. `can_sleep_in` reads like English; the reader never has to trace a chain of `if` blocks.',
      },
      { type: 'h', text: 'PEP 8 habits' },
      {
        type: 'list',
        items: [
          'Use **4 spaces** per level of indentation; never mix tabs and spaces.',
          'Put **one space** around comparison and assignment operators.',
          'Keep lines under about 88 characters.',
          'Leave **two blank lines** between top-level functions.',
          'Write comments for **why**, not for what the code obviously does.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Readable before clever',
        text: 'If you need a comment to explain a boolean expression, try naming part of it as a small predicate function instead.',
      },
    ],
    [
      q(
        'w1-style-1',
        'How many spaces should one indentation level use in Python?',
        ['2', '4', '8', 'Any number, as long as it never changes'],
        1,
        'The Python style guide (PEP 8) and CS50P use 4 spaces per level.',
      ),
      q(
        'w1-style-2',
        'What is the best reason to extract a helper such as is_weekend()?',
        ['It makes the program shorter', 'It gives a concept a name and keeps callers readable', 'It makes execution faster', 'It avoids writing tests'],
        1,
        'Naming a small decision makes the main code read like a description of the problem.',
      ),
    ],
    { practice: { file: 'week1/examples/style.py', label: 'Refactor a nested condition' } },
  ),
  lesson(
    '1',
    '06',
    'briefing',
    'Problem Set 1 Briefing',
    'Problem Set 1 Briefing',
    '8 min',
    'Plan the five Week 1 problems: Deep Thought, Home Federal Savings Bank, File Extensions, Math Interpreter, and Meal Time.',
    [
      {
        type: 'p',
        text: 'Problem Set 1 is all about making small decisions from input. Each problem is short, but the checks are picky about **exact spelling, capitalisation, and spacing** of output.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Core idea'],
        rows: [
          ['Deep Thought', 'Normalise input and compare against several accepted answers'],
          ['Home Federal Savings Bank', 'Check a prefix with startswith'],
          ['File Extensions', 'Take a suffix and map it to a media type'],
          ['Math Interpreter', 'Read an expression, convert operands, choose an operator'],
          ['Meal Time', 'Validate a time and convert it to minutes for range checks'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'A reliable workflow',
        text: 'Read the prompt and examples twice, write a tiny version, run the built-in checks, then fix the first failure. The check output shows exactly what was expected and what your program printed.',
      },
      {
        type: 'p',
        text: 'Before writing code, list the inputs and outputs on paper. Many failed checks come from printing `Yes.` when CS50 expects `Yes` — punctuation is part of the contract.',
      },
    ],
    [
      q(
        'w1-briefing-1',
        'Deep Thought should accept “forty-two” with a hyphen. Which hint makes that easiest?',
        ['Convert the answer to int immediately', 'Strip whitespace and lowercase before comparing', 'Print the answer back unchanged', 'Use a while loop'],
        1,
        'Normalising case and surrounding spaces handles user formatting variations.',
      ),
      q(
        'w1-briefing-2',
        'What should you do first when a built-in check fails because of extra punctuation in the output?',
        ['Ignore the check', 'Compare the expected output character by character with what your program prints', 'Change the check', 'Add a comment'],
        1,
        'The diff shows exact expected and actual output; usually a typo or extra punctuation is the cause.',
      ),
    ],
    {
      resources: [
        { label: 'Official Problem Set 1', url: pset('1') },
        { label: 'Lecture 1 notes', url: notes('1') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),

  // ------------------------------------------------------------ Week 4
  lesson(
    '4',
    '00',
    'welcome',
    'Welcome to Week 4',
    'Welcome & Lecture',
    '15 min + lecture',
    'Step beyond Python’s built-ins: import modules, call APIs, install packages, and parse command-line arguments.',
    [
      {
        type: 'p',
        text: 'A **library** is code someone else already wrote and tested. Python’s **standard library** ships with the interpreter; you gain access with `import`. Third-party packages are installed separately with `pip`.',
      },
      {
        type: 'code',
        code: 'import math\n\nprint(math.sqrt(16))\nprint(math.pi)',
        caption: 'The math module is part of the standard library.',
      },
      {
        type: 'p',
        text: 'This week you will use modules for randomness and maths, talk to web APIs, use packages such as `requests`, and build tools that accept arguments from the command line.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Watch the lecture, then experiment',
        text: 'The practice files in this week use only the standard library so they run offline in this workspace.',
      },
    ],
    [
      q(
        'w4-welcome-1',
        'What does the import keyword do?',
        ['Downloads a package from the internet', 'Makes code from another module available in your file', 'Runs a Python file', 'Comments out a section'],
        1,
        'import loads an already installed module so you can use its names.',
      ),
      q(
        'w4-welcome-2',
        'Which import style lets you call sqrt(16) directly without the math prefix?',
        ['import math', 'from math import sqrt', 'import sqrt', 'math = import("sqrt")'],
        1,
        'from math import sqrt brings just that name into your namespace.',
      ),
    ],
    {
      lecture: lecture('4', 'CS50P — Lecture 4: Libraries', 'MztLZWibctI'),
      resources: [
        { label: 'Lecture 4 notes', url: notes('4') },
        { label: 'Official Problem Set 4', url: pset('4') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),
  lesson(
    '4',
    '01',
    'imports',
    'Modules & Imports',
    'Modules & Imports',
    '10 min',
    'Import modules cleanly, explore their names, and choose between import, from, and aliases.',
    [
      {
        type: 'p',
        text: 'Import a module when you need its tools. `import math` gives you the module as a namespace; `from math import sqrt` pulls one name in directly.',
      },
      {
        type: 'code',
        code: 'import math\nfrom random import choice\n\nprint(math.floor(3.9))\nprint(choice(["rock", "paper", "scissors"]))',
      },
      { type: 'h', text: 'Reading a module’s documentation' },
      {
        type: 'p',
        text: 'In a terminal, run `python -c "import math; help(math)"` or browse the official Python docs. Each function’s signature tells you what arguments it expects and what it returns.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Avoid wildcard imports',
        text: '`from math import *` hides where names came from and can overwrite your own variables. Prefer explicit imports.',
      },
      {
        type: 'code',
        code: 'import math as m\n\nradius = 3\narea = m.pi * radius ** 2\nprint(f"Area: {area:.2f}")',
        caption: 'Aliases are useful for long or commonly abbreviated module names.',
      },
    ],
    [
      q(
        'w4-imports-1',
        'After from random import randint, how do you generate a number from 1 to 6?',
        ['random.randint(1, 6)', 'randint(1, 6)', 'random(1, 6)', 'int.random(1, 6)'],
        1,
        'The from import puts randint directly in your namespace.',
      ),
      q(
        'w4-imports-2',
        'Why is from math import * discouraged?',
        ['It only works in Python 2', 'It makes imported names harder to trace and can overwrite yours', 'It downloads extra packages', 'It prevents calling math functions'],
        1,
        'Explicit imports document dependencies and avoid name collisions.',
      ),
    ],
    { practice: { file: 'week4/examples/imports.py', label: 'Try standard-library imports' } },
  ),
  lesson(
    '4',
    '02',
    'random',
    'random & statistics',
    'random & statistics',
    '11 min',
    'Make unpredictable choices with random and summarise data with statistics.',
    [
      {
        type: 'p',
        text: 'The `random` module produces pseudorandom values. Use it for games, sampling, and simulations — not for security.',
      },
      {
        type: 'code',
        code: 'import random\n\ncoin = random.choice(["heads", "tails"])\nroll = random.randint(1, 6)\nnums = [1, 2, 3, 4, 5]\nrandom.shuffle(nums)\nprint(coin, roll, nums)',
      },
      {
        type: 'table',
        headers: ['Call', 'Result'],
        rows: [
          ['random.choice(seq)', 'one random item from seq'],
          ['random.randint(a, b)', 'integer from a to b, inclusive'],
          ['random.shuffle(seq)', 'reorders seq in place'],
          ['random.sample(seq, k)', 'list of k unique items'],
          ['random.seed(n)', 'makes the sequence reproducible'],
        ],
      },
      {
        type: 'code',
        code: 'import statistics\n\nscores = [88, 92, 79, 92, 100]\nprint(statistics.mean(scores))\nprint(statistics.median(scores))',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Testing randomness',
        text: 'Set `random.seed(42)` in a test so the “random” choices are predictable. Remove the seed when shipping a game.',
      },
    ],
    [
      q(
        'w4-random-1',
        'Which call returns an integer from 1 to 10 inclusive?',
        ['random.randint(1, 10)', 'random.randint(1, 9)', 'random.choice(range(10))', 'random.randint(0, 10)'],
        0,
        'randint includes both endpoints.',
      ),
      q(
        'w4-random-2',
        'What does random.shuffle(items) return?',
        ['A new shuffled list', 'None — it shuffles items in place', 'A number', 'A sorted copy'],
        1,
        'shuffle mutates the list and returns None.',
      ),
    ],
    { practice: { file: 'week4/examples/random_practice.py', label: 'Roll dice and summarise scores' } },
  ),
  lesson(
    '4',
    '03',
    'apis',
    'requests & APIs',
    'requests & APIs',
    '13 min',
    'Call a web API with requests, read JSON, handle HTTP errors, and keep network code graceful.',
    [
      {
        type: 'p',
        text: 'An **API** is a URL that returns data rather than a web page. The response is usually JSON, which Python turns into dictionaries and lists.',
      },
      {
        type: 'code',
        code: 'import requests\n\nresponse = requests.get("https://api.example.com/data")\nresponse.raise_for_status()\ndata = response.json()\nprint(data["title"])',
      },
      {
        type: 'p',
        text: '`requests.get` returns a `Response`. `raise_for_status()` raises an exception for 4xx/5xx responses, and `.json()` decodes the body.',
      },
      {
        type: 'table',
        headers: ['Line', 'What it does'],
        rows: [
          ['requests.get(url)', 'sends a GET request'],
          ['response.status_code', 'HTTP status, e.g. 200 or 404'],
          ['response.raise_for_status()', 'raises requests.HTTPError for bad statuses'],
          ['response.json()', 'decodes a JSON body into Python data'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Networks fail',
        text: 'Wrap API calls in `try/except requests.RequestException` and show a friendly error. Never assume the network is available.',
      },
      {
        type: 'code',
        code: 'try:\n    response = requests.get(url, timeout=5)\n    response.raise_for_status()\n    data = response.json()\nexcept requests.RequestException:\n    print("Could not reach the service.")',
      },
    ],
    [
      q(
        'w4-apis-1',
        'What does response.json() return?',
        ['The raw response text', 'Python data decoded from JSON', 'The HTTP status code', 'A new request'],
        1,
        'JSON objects map to dicts, arrays to lists, and scalars to Python values.',
      ),
      q(
        'w4-apis-2',
        'Why add a timeout to requests.get?',
        ['To make the request slower', 'So a stalled server cannot freeze your program forever', 'To bypass errors', 'To decode JSON faster'],
        1,
        'A timeout bounds how long you wait for the server.',
      ),
    ],
    { practice: { file: 'week4/examples/api.py', label: 'Read the API example' } },
  ),
  lesson(
    '4',
    '04',
    'packages',
    'Packages & pip',
    'Packages & pip',
    '11 min',
    'Install third-party packages with pip, keep projects isolated with virtual environments, and know what you are importing.',
    [
      {
        type: 'p',
        text: 'The standard library is only the beginning. **PyPI** hosts third-party packages; `pip` installs them. Popular CS50P examples include `requests`, `emoji`, and `pyfiglet`.',
      },
      {
        type: 'code',
        code: '# in a terminal\npython -m pip install requests\npython -m pip list\npython -m pip freeze > requirements.txt',
      },
      {
        type: 'p',
        text: 'A **virtual environment** keeps one project’s packages separate from other projects and from your system Python.',
      },
      {
        type: 'code',
        code: 'python -m venv .venv\n# Windows\n.venv\\Scripts\\activate\n# macOS / Linux\nsource .venv/bin/activate\npip install requests',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Practice versions in this studio',
        text: 'This workspace has no third-party Python packages installed. The problem pages use local alternatives so every check runs offline; on cs50.dev you can use the real `emoji` and `pyfiglet` packages.',
      },
    ],
    [
      q(
        'w4-packages-1',
        'Which command installs the requests package?',
        ['python -m pip install requests', 'python install requests', 'pip requests --get', 'import requests'],
        0,
        'pip installs packages; running it through python -m uses the interpreter you chose.',
      ),
      q(
        'w4-packages-2',
        'Why use a virtual environment for a project?',
        ['It makes Python faster', 'It isolates the project’s packages and versions', 'It removes the standard library', 'It avoids writing code'],
        1,
        'Virtual environments keep dependencies separate per project.',
      ),
    ],
    { practice: { file: 'week4/examples/packages.py', label: 'Review the package workflow' } },
  ),
  lesson(
    '4',
    '05',
    'argparse',
    'argparse & CLI Tools',
    'argparse & CLI Tools',
    '12 min',
    'Build professional command-line interfaces with argparse, positional arguments, and optional flags.',
    [
      {
        type: 'p',
        text: 'A command-line tool can read arguments with `sys.argv`, but `argparse` gives you help text, validation, and named options for free.',
      },
      {
        type: 'code',
        code: 'import argparse\n\nparser = argparse.ArgumentParser(description="Greet someone")\nparser.add_argument("name", help="person to greet")\nparser.add_argument("-n", "--times", type=int, default=1)\nargs = parser.parse_args()\n\nfor _ in range(args.times):\n    print(f"Hello, {args.name}!")',
      },
      {
        type: 'p',
        text: 'Run it with `python greet.py Ada -n 3`. Positional arguments are required; flags with `--` are optional and get useful defaults.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Validate what argparse gives you',
        text: 'argparse checks types, not domain rules. If `--times` must be positive, check `args.times < 1` and exit with a helpful message.',
      },
      {
        type: 'code',
        code: 'if args.times < 1:\n    parser.error("--times must be at least 1")',
      },
    ],
    [
      q(
        'w4-argparse-1',
        'Which call adds an optional flag that can be written as -n or --times?',
        ['add_argument("times")', 'add_argument("-n", "--times")', 'add_flag("times")', 'option("--times")'],
        1,
        'A flag with a short and long form declares both names in one add_argument call.',
      ),
      q(
        'w4-argparse-2',
        'What does parser.parse_args() return?',
        ['A string of raw command-line text', 'A namespace object with attributes for each argument', 'A list of errors', 'The help message'],
        1,
        'args.name and args.times read the parsed values.',
      ),
    ],
    { practice: { file: 'week4/examples/argparse_demo.py', label: 'Try reading sys.argv' } },
  ),
  lesson(
    '4',
    '06',
    'briefing',
    'Problem Set 4 Briefing',
    'Problem Set 4 Briefing',
    '9 min',
    'Plan six varied programs: Emoji, Frank Ian and Glen’s Letters, Bitcoin Price Index, Adieu Adieu, Guessing Game, and Little Professor.',
    [
      {
        type: 'p',
        text: 'Problem Set 4 mixes string processing, external packages, randomness, and loops. The common thread is **using tools**: functions and modules that already solve part of the problem.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Core idea'],
        rows: [
          ['Emoji', 'Replace text aliases with emoji'],
          ['Frank, Ian and Glen’s Letters', 'Render text in a banner font'],
          ['Bitcoin Price Index', 'Convert an amount using an exchange rate'],
          ['Adieu, Adieu', 'Collect names until EOF and format a list'],
          ['Guessing Game', 'Loop until the random target is guessed'],
          ['Little Professor', 'Generate arithmetic questions and score answers'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Offline-friendly practice',
        text: 'The studio versions of these problems use local data (an emoji map, a banner font, and a fixed BTC rate) so the checks always work. The logic — prompting, loops, validation, formatting — is the same as the official version.',
      },
    ],
    [
      q(
        'w4-briefing-1',
        'In the Guessing Game, why is an input loop needed?',
        ['To make the program longer', 'The user should be able to guess repeatedly until correct', 'To avoid using random', 'To print every answer'],
        1,
        'A while loop keeps prompting until the user lands on the target.',
      ),
      q(
        'w4-briefing-2',
        'What pattern produces the Oxford comma in Adieu Adieu?',
        ['Always join with commas only', 'Join all but the last with ", ", then add ", and " and the last item when there are three or more', 'Put "and" before every name', 'Use a while loop'],
        1,
        'Two names use "X and Y"; three or more use "X, Y, and Z".',
      ),
    ],
    {
      resources: [
        { label: 'Official Problem Set 4', url: pset('4') },
        { label: 'Lecture 4 notes', url: notes('4') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),

  // ------------------------------------------------------------ Week 5
  lesson(
    '5',
    '00',
    'welcome',
    'Welcome to Week 5',
    'Welcome & Lecture',
    '15 min + lecture',
    'Learn to trust your code: write small automated tests that prove each function behaves correctly.',
    [
      {
        type: 'p',
        text: 'A **unit test** runs one small piece of your program and checks its result. Tests are how professionals change code without fear of breaking something they forgot about.',
      },
      {
        type: 'code',
        code: 'from calculator import square\n\n\ndef test_square():\n    assert square(2) == 4\n    assert square(3) == 9\n    assert square(-2) == 4',
      },
      {
        type: 'p',
        text: 'This week you will write assertions, discover what `pytest` automates, test for exceptions, and learn to think in edge cases.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Tests are code too',
        text: 'Test functions should be small, readable, and independent. A failing test should tell you exactly which behaviour broke.',
      },
    ],
    [
      q(
        'w5-welcome-1',
        'What is a unit test?',
        ['A large simulation of the whole program', 'A small automated check of one piece of behaviour', 'A comment in the source file', 'A type hint'],
        1,
        'Unit tests isolate a small unit — usually one function — and verify its output.',
      ),
      q(
        'w5-welcome-2',
        'What does an assert statement do when its condition is False?',
        ['Prints a warning and continues', 'Raises AssertionError and stops the test', 'Returns False from the function', 'Deletes the line'],
        1,
        'assert raises AssertionError when the expression is falsy.',
      ),
    ],
    {
      lecture: lecture('5', 'CS50P — Lecture 5: Unit Tests', 'tIrcxwLqzjQ'),
      resources: [
        { label: 'Lecture 5 notes', url: notes('5') },
        { label: 'Official Problem Set 5', url: pset('5') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),
  lesson(
    '5',
    '01',
    'why',
    'Why Tests?',
    'Why Tests?',
    '10 min',
    'See how tests catch regressions, document behavior, and free you to refactor without fear.',
    [
      {
        type: 'p',
        text: 'Manual testing proves a program worked **once**, with the inputs you happened to type. Automated tests prove it keeps working every time you change something.',
      },
      {
        type: 'p',
        text: 'A **regression** is an old bug that returns. Tests are your safety net: if a refactor breaks an old promise, a test fails immediately instead of a user finding out later.',
      },
      {
        type: 'table',
        headers: ['Question', 'Answer'],
        rows: [
          ['What input is typical?', 'Test the happy path'],
          ['What input is unusual but valid?', 'Test empty, zero, negative, or large values'],
          ['What input is invalid?', 'Test that the program rejects it'],
          ['What might change later?', 'Write a test that protects it'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Tests as documentation',
        text: 'Well-named tests describe the rules of your program. A new teammate can read them to learn what the code promises.',
      },
    ],
    [
      q(
        'w5-why-1',
        'Which is a regression?',
        ['A new feature', 'An old bug that comes back after a change', 'A type hint', 'A passing test'],
        1,
        'Regression tests make sure fixed bugs stay fixed.',
      ),
      q(
        'w5-why-2',
        'Which input set is the best first set of tests for a function that says hello?',
        ['Only "world"', 'A normal name, an empty name, and a name with spaces', 'Only a 500-character name', 'No inputs'],
        1,
        'Cover the typical case first, then edge cases.',
      ),
    ],
    { practice: { file: 'week5/examples/asserts.py', label: 'Run your first assertions' } },
  ),
  lesson(
    '5',
    '02',
    'pytest',
    'assert & pytest',
    'assert & pytest',
    '11 min',
    'From plain asserts to pytest’s automatic discovery, clear failure messages, and simple test files.',
    [
      {
        type: 'p',
        text: 'A test file names functions `test_...` and uses `assert` to state what must be true. Running plain Python runs the file; `pytest` finds every test function automatically.',
      },
      {
        type: 'code',
        code: '# test_calculator.py\ndef test_square_zero():\n    assert square(0) == 0\n\ndef test_square_negative():\n    assert square(-3) == 9',
        caption: 'pytest discovers files named test_*.py and functions named test_*.',
      },
      {
        type: 'code',
        code: 'def test_square():\n    assert square(2) == 4, "square(2) should be 4"',
        caption: 'After a comma, the message is shown if the assertion fails.',
      },
      {
        type: 'p',
        text: 'In this workspace you can run a test file with the Run button if it calls its test functions at the bottom. On cs50.dev and in most projects, run `pytest test_file.py` from the terminal.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'A green run with no tests means nothing',
        text: 'If pytest finds no tests, it reports “no tests ran”. Silent discovery bugs are common — keep the `test_` prefixes and run pytest with `-v`.',
      },
    ],
    [
      q(
        'w5-pytest-1',
        'What file name does pytest automatically discover?',
        ['calculator_test.py', 'test_calculator.py', 'tests.py', 'my-tests.py'],
        1,
        'pytest looks for files matching test_*.py (and *_test.py).',
      ),
      q(
        'w5-pytest-2',
        'When does assert square(2) == 4 fail?',
        ['When square(2) returns 4', 'When square(2) returns anything other than 4', 'Only when it is in a function', 'Never'],
        1,
        'An assert fails whenever its condition is false.',
      ),
    ],
    { practice: { file: 'week5/examples/test_demo.py', label: 'Try a test file' } },
  ),
  lesson(
    '5',
    '03',
    'exceptions',
    'Testing Exceptions',
    'Testing Exceptions',
    '12 min',
    'Use pytest.raises to test invalid input, and learn which exceptions should be raised where.',
    [
      {
        type: 'p',
        text: 'Good code fails loudly on invalid input. A test for invalid input should expect a specific exception — not just any crash.',
      },
      {
        type: 'code',
        code: 'import pytest\nfrom fuel import convert\n\n\ndef test_convert():\n    assert convert("3/4") == 75\n    assert convert("1/4") == 25\n\n\ndef test_convert_invalid():\n    with pytest.raises(ValueError):\n        convert("three/four")\n\n\ndef test_convert_zero():\n    with pytest.raises(ZeroDivisionError):\n        convert("1/0")',
      },
      {
        type: 'p',
        text: '`pytest.raises(ValueError)` fails if the block returns normally, and also fails if it raises a different exception. That precision matters.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Test the boundary values',
        text: 'For `gauge`, test 0, 1, 99, and 100 as well as values outside the valid range. Bugs love edges.',
      },
    ],
    [
      q(
        'w5-exceptions-1',
        'What happens if the code inside pytest.raises(ValueError) does not raise?',
        ['The test passes', 'The test fails', 'pytest prints a warning only', 'The code is skipped'],
        1,
        'pytest.raises expects the exception; absence is a failure.',
      ),
      q(
        'w5-exceptions-2',
        'Which test name best describes testing convert("3/4")?',
        ['test1', 'test_convert_valid_fraction', 'test_convert', 'test_everything'],
        1,
        'A descriptive name tells future readers what behaviour is protected.',
      ),
    ],
    { practice: { file: 'week5/examples/raises_demo.py', label: 'Test an exception with try/except' } },
  ),
  lesson(
    '5',
    '04',
    'tdd',
    'Thinking in Edge Cases',
    'Edge Cases & TDD',
    '12 min',
    'Design tests before the code: red, green, refactor, and a checklist that finds hidden bugs.',
    [
      {
        type: 'p',
        text: '**Test-driven development** flips the usual order: first write a failing test that describes the desired behavior, then write the simplest code to pass it, then clean up.',
      },
      {
        type: 'list',
        items: [
          '**Red** — write a test for one small behavior and watch it fail.',
          '**Green** — write the simplest implementation that passes.',
          '**Refactor** — improve names and structure while keeping the test green.',
        ],
      },
      { type: 'h', text: 'Edge-case checklist' },
      {
        type: 'table',
        headers: ['Case', 'Example question'],
        rows: [
          ['Empty', 'What happens with no input or an empty string?'],
          ['Boundary', 'What happens at the smallest and largest allowed value?'],
          ['Negative', 'Are negative numbers accepted or rejected?'],
          ['Types', 'What if the user enters words instead of digits?'],
          ['Duplicate', 'Does the same value appear twice?'],
          ['Whitespace & case', 'Do spaces or capitals change the behaviour?'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Write one test at a time',
        text: 'A batch of ten failing tests is hard to debug. Add one, make it pass, then add the next.',
      },
    ],
    [
      q(
        'w5-tdd-1',
        'In red-green-refactor, what happens first?',
        ['Refactor the code', 'Write a failing test that describes the behavior', 'Optimise for speed', 'Delete all tests'],
        1,
        'A failing test gives you a concrete target and proves the test can fail.',
      ),
      q(
        'w5-tdd-2',
        'Which edge case is most likely to break a function that averages a list?',
        ['A list of one number', 'An empty list', 'Two positive numbers', 'A list of floats'],
        1,
        'Averaging an empty list divides by zero, so it needs an explicit rule.',
      ),
    ],
    { practice: { file: 'week5/examples/edge_cases.py', label: 'Explore edge cases' } },
  ),
  lesson(
    '5',
    '05',
    'organize',
    'Organizing Tests',
    'Organizing Tests',
    '10 min',
    'Structure test files, keep tests independent, and use fixtures for shared setup.',
    [
      {
        type: 'p',
        text: 'Keep tests in files that mirror your source files: `twttr.py` gets `test_twttr.py`, `fuel.py` gets `test_fuel.py`. Each test should set up its own data so test order never matters.',
      },
      {
        type: 'code',
        code: 'import pytest\n\n\n@pytest.fixture\ndef jar():\n    return Jar(12)',
        caption: 'Fixtures create fresh setup for each test that requests them.',
      },
      {
        type: 'p',
        text: 'Group related assertions in one test only when they describe one behavior. Otherwise, when one assertion fails, later ones in the same function never run.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Independent tests',
        text: 'Never rely on a previous test having run. Run tests in a different order and they should still pass.',
      },
    ],
    [
      q(
        'w5-organize-1',
        'Why should tests be independent of each other?',
        ['So they run faster', 'So any single test can run alone and still mean the same thing', 'So you never need assertions', 'So pytest prints less output'],
        1,
        'Independence makes failures reliable and easy to isolate.',
      ),
      q(
        'w5-organize-2',
        'What does a pytest fixture do?',
        ['Ships your code to production', 'Provides fresh setup/data to tests that request it', 'Deletes failing tests', 'Converts strings to numbers'],
        1,
        'Fixtures supply reusable setup and run again for each test that uses them.',
      ),
    ],
    { practice: { file: 'week5/examples/organize.py', label: 'Review independent test setup' } },
  ),
  lesson(
    '5',
    '06',
    'briefing',
    'Problem Set 5 Briefing',
    'Problem Set 5 Briefing',
    '8 min',
    'Plan the Week 5 set: Testing my twttr, Back to the Bank, Re-requesting a Vanity Plate, and Refueling.',
    [
      {
        type: 'p',
        text: 'The official Problem Set 5 asks you to write tests for earlier programs. In this studio, the checks validate the behaviours your tests are protecting, so you get the same edge-case feedback instantly.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Functions checked'],
        rows: [
          ['Testing my twttr', 'shorten(text)'],
          ['Back to the Bank', 'value(greeting)'],
          ['Re-requesting a Vanity Plate', 'is_valid(plate)'],
          ['Refueling', 'convert(fraction), gauge(percentage)'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Think in test cases as you code',
        text: 'Before running the checks, write down three inputs you expect to be tricky. Good tests fail for the right reason before you fix them.',
      },
      {
        type: 'p',
        text: 'Exception behavior matters: Refueling must raise `ValueError` for a non-fraction or out-of-range percentage and `ZeroDivisionError` when the denominator is zero. The checks test those exact exceptions.',
      },
    ],
    [
      q(
        'w5-briefing-1',
        'For Refueling, what should convert("1/0") raise?',
        ['ValueError', 'ZeroDivisionError', 'IndexError', 'Nothing'],
        1,
        'The denominator is zero, so the error must be ZeroDivisionError.',
      ),
      q(
        'w5-briefing-2',
        'Why test punctuation in a vowel-removal function?',
        ['Punctuation is always removed', 'Punctuation should stay while only vowels disappear', 'Punctuation causes an error', 'To make tests longer'],
        1,
        'Only vowels are removed; punctuation and spaces should remain untouched.',
      ),
    ],
    {
      resources: [
        { label: 'Official Problem Set 5', url: pset('5') },
        { label: 'Lecture 5 notes', url: notes('5') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),

  // ------------------------------------------------------------ Week 6
  lesson(
    '6',
    '00',
    'welcome',
    'Welcome to Week 6',
    'Welcome & Lecture',
    '15 min + lecture',
    'Make your programs persistent: read files, write results, process CSV data, and work with images.',
    [
      {
        type: 'p',
        text: 'Until now, every run started from a blank slate. With **files**, your programs can read existing data and save results for later.',
      },
      {
        type: 'code',
        code: 'with open("notes.txt", "r", encoding="utf-8") as file:\n    for line in file:\n        print(line.rstrip())',
        caption: 'The with block closes the file automatically when it ends.',
      },
      {
        type: 'p',
        text: 'You will read and write text files, parse and write CSV, handle paths safely with pathlib, and discover how images are just another kind of file.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Your workspace is real',
        text: 'Files you create while running programs live in a temporary sandbox for that run. The workspace files you edit are saved in your browser and copied into the sandbox each time you press Run.',
      },
    ],
    [
      q(
        'w6-welcome-1',
        'Why is the with statement preferred when opening files?',
        ['It makes the file smaller', 'It closes the file automatically, even if an error occurs', 'It encrypts the file', 'It only works with CSV'],
        1,
        'A context manager guarantees the file is closed when the block exits.',
      ),
      q(
        'w6-welcome-2',
        'What does the mode "r" mean in open("data.txt", "r")?',
        ['Write', 'Read', 'Rename', 'Reset'],
        1,
        'r opens an existing file for reading.',
      ),
    ],
    {
      lecture: lecture('6', 'CS50P — Lecture 6: File I/O', 'KD-Yoel6EVQ'),
      resources: [
        { label: 'Lecture 6 notes', url: notes('6') },
        { label: 'Official Problem Set 6', url: pset('6') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),
  lesson(
    '6',
    '01',
    'reading',
    'Reading Files',
    'Reading Files',
    '11 min',
    'Open text files safely and read all lines, line by line, or a chunk at a time.',
    [
      {
        type: 'p',
        text: 'Use a `with` block so Python closes the file for you. Iterating over an open file yields one line at a time, including its trailing newline.',
      },
      {
        type: 'code',
        code: 'with open("notes.txt", encoding="utf-8") as file:\n    text = file.read()\n\nwith open("notes.txt", encoding="utf-8") as file:\n    lines = file.readlines()\n\nprint(text)\nprint(lines)',
      },
      {
        type: 'p',
        text: 'For large files, iterate line by line instead of loading everything into memory. Use `.rstrip()` to remove the newline when printing or comparing.',
      },
      {
        type: 'table',
        headers: ['Method', 'Returns'],
        rows: [
          ['file.read()', 'the whole remaining file as one string'],
          ['file.readline()', 'the next line as a string'],
          ['file.readlines()', 'a list of all remaining lines'],
          ['for line in file:', 'one line at a time, without storing the list'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'FileNotFoundError',
        text: 'Opening a path that does not exist raises FileNotFoundError. Check the path relative to the working directory or wrap it in try/except.',
      },
    ],
    [
      q(
        'w6-reading-1',
        'Which method returns a list of every line in a file?',
        ['read()', 'readline()', 'readlines()', 'lines()'],
        2,
        'readlines() returns a list; each item still has its newline character.',
      ),
      q(
        'w6-reading-2',
        'What does line.rstrip() remove?',
        ['All text', 'The trailing newline and whitespace', 'The first character', 'Only vowels'],
        1,
        'rstrip() strips trailing whitespace, which cleans up the newline.',
      ),
    ],
    { practice: { file: 'week6/examples/read_file.py', label: 'Read the example notes file' } },
  ),
  lesson(
    '6',
    '02',
    'writing',
    'Writing Files',
    'Writing Files',
    '11 min',
    'Create and append to files safely, add newlines deliberately, and avoid overwriting data by accident.',
    [
      {
        type: 'p',
        text: 'Opening a file with `"w"` creates it or **erases its old contents**. `"a"` appends to the end. `"x"` fails if the file already exists.',
      },
      {
        type: 'code',
        code: 'with open("diary.txt", "a", encoding="utf-8") as file:\n    file.write("Day 1: learned to write files\\n")',
      },
      {
        type: 'p',
        text: '`.write()` does not add a newline automatically — include `\\n` yourself. For multiple lines, use `writelines` with newline-terminated strings.',
      },
      {
        type: 'table',
        headers: ['Mode', 'Creates file?', 'Effect'],
        rows: [
          ['"r"', 'No', 'read only; error if missing'],
          ['"w"', 'Yes', 'replace all contents'],
          ['"a"', 'Yes', 'add to the end'],
          ['"x"', 'Yes', 'error if it already exists'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: '“w” is destructive',
        text: 'Before opening a file in write mode, ask whether you mean to replace it or append to it.',
      },
      {
        type: 'code',
        code: 'from pathlib import Path\n\npath = Path("diary.txt")\npath.write_text("Hello, file!\\n", encoding="utf-8")\nprint(path.read_text(encoding="utf-8"))',
      },
    ],
    [
      q(
        'w6-writing-1',
        'Which mode adds text to the end of an existing file?',
        ['"r"', '"w"', '"a"', '"x"'],
        2,
        'a opens for appending without erasing the old contents.',
      ),
      q(
        'w6-writing-2',
        'What does file.write("hello") put in the file?',
        ['hello followed by a newline', 'hello with no newline', 'A list containing hello', 'Nothing until you close'],
        1,
        'write() adds exactly the characters you give it; you control newlines.',
      ),
    ],
    { practice: { file: 'week6/examples/write_file.py', label: 'Write and read back a file' } },
  ),
  lesson(
    '6',
    '03',
    'csv',
    'CSV Files',
    'CSV Files',
    '13 min',
    'Read tabular data with csv.reader and DictReader, then write clean rows with writer and DictWriter.',
    [
      {
        type: 'p',
        text: 'CSV stores tables as text. Use Python’s `csv` module instead of splitting on commas — it handles quoted fields containing commas automatically.',
      },
      {
        type: 'code',
        code: 'import csv\n\nwith open("people.csv", newline="", encoding="utf-8") as file:\n    reader = csv.reader(file)\n    for row in reader:\n        print(row)',
      },
      { type: 'h', text: 'DictReader is often easier to read' },
      {
        type: 'code',
        code: 'import csv\n\nwith open("people.csv", newline="", encoding="utf-8") as file:\n    reader = csv.DictReader(file)\n    for row in reader:\n        print(row["name"], row["house"])',
      },
      { type: 'h', text: 'Writing CSV' },
      {
        type: 'code',
        code: 'import csv\n\nwith open("output.csv", "w", newline="", encoding="utf-8") as file:\n    writer = csv.DictWriter(file, fieldnames=["first", "last", "house"])\n    writer.writeheader()\n    writer.writerow({"first": "Hannah", "last": "Abbott", "house": "Gryffindor"})',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'newline=""',
        text: 'When opening CSV files, pass `newline=""` so Python does not double up line endings on Windows.',
      },
    ],
    [
      q(
        'w6-csv-1',
        'Which reader gives each row as a dictionary keyed by the header row?',
        ['csv.reader', 'csv.DictReader', 'csv.DictWriter', 'csv.parse'],
        1,
        'DictReader maps header names to values for each row.',
      ),
      q(
        'w6-csv-2',
        'Why pass newline="" when opening a CSV file?',
        ['It deletes blank rows', 'It prevents extra blank lines on Windows', 'It converts values to numbers', 'It closes the file early'],
        1,
        'The csv module handles line endings itself; newline="" keeps it consistent.',
      ),
    ],
    { practice: { file: 'week6/examples/read_csv.py', label: 'Read the sample CSV' } },
  ),
  lesson(
    '6',
    '04',
    'paths',
    'Paths & Command-Line Files',
    'Paths & CLI Files',
    '12 min',
    'Use pathlib and sys.argv to build file tools that know where files live and what they are called.',
    [
      {
        type: 'p',
        text: 'A command-line file tool often takes arguments like `python lines.py counter.py`. `sys.argv` is a list of those arguments: `sys.argv[0]` is the script name.',
      },
      {
        type: 'code',
        code: 'import sys\n\nif len(sys.argv) != 2:\n    sys.exit("Usage: python lines.py file.py")\n\npath = sys.argv[1]\nprint(path)',
      },
      { type: 'h', text: 'pathlib' },
      {
        type: 'code',
        code: 'from pathlib import Path\n\npath = Path("folder") / "notes.txt"\nprint(path.exists())\nprint(path.suffix)\nprint(path.stem)\nprint(path.read_text(encoding="utf-8"))',
      },
      {
        type: 'p',
        text: '`Path` uses `/` to join parts on every operating system. `.suffix`, `.name`, and `.stem` extract the extension, file name, and name without extension.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Studio versions',
        text: 'The terminal here runs one file without argument flags, so the Week 6 practice problems ask for the file name with input(). The same pathlib code works with sys.argv on cs50.dev.',
      },
    ],
    [
      q(
        'w6-paths-1',
        'What is sys.argv[0]?',
        ['The first user argument', 'The name of the script being run', 'The working directory', 'The file contents'],
        1,
        'User arguments start at sys.argv[1].',
      ),
      q(
        'w6-paths-2',
        'What does Path("data.csv").suffix return?',
        ['data', '.csv', 'csv', 'data.csv'],
        1,
        'suffix includes the leading dot.',
      ),
    ],
    { practice: { file: 'week6/examples/paths.py', label: 'Try pathlib' } },
  ),
  lesson(
    '6',
    '05',
    'images',
    'Working with Images',
    'Working with Images',
    '12 min',
    'Discover how images are grids of pixels, and use Pillow to inspect, resize, and create image files.',
    [
      {
        type: 'p',
        text: 'An image file stores a grid of **pixels**, each with red, green, blue, and sometimes alpha values. The third-party **Pillow** library (imported as `PIL`) gives Python tools to open and edit them.',
      },
      {
        type: 'code',
        code: 'from PIL import Image\n\nimage = Image.open("shirt.png")\nprint(image.size, image.mode)\nthumbnail = image.resize((200, 200))\nthumbnail.save("thumb.png")',
      },
      {
        type: 'p',
        text: 'Pillow works with bounding boxes as `(left, top, right, bottom)`. `.crop`, `.resize`, and `.paste` are enough to build a surprising number of tools.',
      },
      {
        type: 'table',
        headers: ['Call', 'Result'],
        rows: [
          ['Image.open(path)', 'loads an image'],
          ['image.size', '(width, height) tuple'],
          ['image.mode', 'e.g. RGB or RGBA'],
          ['image.resize((w, h))', 'a resized copy'],
          ['image.save(path)', 'writes an image file'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Pillow is third-party',
        text: 'Install it with `python -m pip install pillow` on a machine that has internet. This workspace’s offline problems use SVG or text instead.',
      },
    ],
    [
      q(
        'w6-images-1',
        'Which module name do you import after installing Pillow?',
        ['pillow', 'PIL', 'image', 'Pillow.Image'],
        1,
        'Pillow is installed as pillow but imported as PIL.',
      ),
      q(
        'w6-images-2',
        'What does image.size contain?',
        ['The file size in bytes', 'A (width, height) tuple', 'The number of colours', 'The file path'],
        1,
        'size is a tuple of the image’s pixel dimensions.',
      ),
    ],
    { practice: { file: 'week6/examples/images.py', label: 'Read the image workflow' } },
  ),
  lesson(
    '6',
    '06',
    'briefing',
    'Problem Set 6 Briefing',
    'Problem Set 6 Briefing',
    '9 min',
    'Plan four file-powered programs: Lines of Code, Pizza Py, Scourgify, and CS50 Shirtificate.',
    [
      {
        type: 'p',
        text: 'This week’s problems all read data, transform it, and output a result. The challenge is rarely the loop — it is handling messy data and getting the output format exact.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Core idea'],
        rows: [
          ['Lines of Code', 'Count non-blank, non-comment lines in a Python file'],
          ['Pizza Py', 'Read a CSV menu and print an aligned table'],
          ['Scourgify', 'Turn “Last, First” names into separate first and last columns'],
          ['CS50 Shirtificate', 'Generate a custom document with the user’s name'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Studio versions',
        text: 'The studio problems prompt for file names instead of reading sys.argv, and Shirtificate produces an SVG instead of a PDF. The data handling and formatting practice are the same.',
      },
      {
        type: 'p',
        text: 'Remember to strip whitespace before testing a line for comments, and use `split(",")` only after reading via the csv module. Small details decide whether checks pass.',
      },
    ],
    [
      q(
        'w6-briefing-1',
        'Which lines should Lines of Code not count?',
        ['Lines containing print', 'Blank lines and lines starting with #', 'Lines inside main', 'Import statements'],
        1,
        'Only lines with code after stripping whitespace are counted.',
      ),
      q(
        'w6-briefing-2',
        'What does Scourgify fix about the input names?',
        ['Capitalisation only', 'Splits “Last, First” into first and last fields', 'Removes all quotes from the CSV', 'Sorts the rows'],
        1,
        'The input stores names as “Last, First” and the output wants separate first and last columns.',
      ),
    ],
    {
      resources: [
        { label: 'Official Problem Set 6', url: pset('6') },
        { label: 'Lecture 6 notes', url: notes('6') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),

  // ------------------------------------------------------------ Week 7
  lesson(
    '7',
    '00',
    'welcome',
    'Welcome to Week 7',
    'Welcome & Lecture',
    '15 min + lecture',
    'Describe patterns instead of writing endless if statements: regular expressions are a mini-language for matching text.',
    [
      {
        type: 'p',
        text: 'A **regular expression** (regex) is a pattern that describes a set of strings. Instead of checking characters one by one, you ask: “does this text have a shape that matches?”',
      },
      {
        type: 'code',
        code: 'import re\n\nif re.search(r"^\\d{3}-\\d{2}-\\d{4}$", ssn):\n    print("Valid SSN")',
        caption: 'Three digits, a dash, two digits, a dash, four digits.',
      },
      {
        type: 'p',
        text: 'Regex is compact but easy to misread. This week you will learn the core syntax, then build validators for IP addresses and YouTube URLs, and reformat times and dates.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Always use raw strings',
        text: 'Write patterns as `r"..."` so backslashes reach Python’s regex engine unchanged.',
      },
    ],
    [
      q(
        'w7-welcome-1',
        'What does the regex ^ match?',
        ['Any digit', 'The start of the string', 'Any uppercase letter', 'The end of the string'],
        1,
        '^ anchors the pattern at the beginning; $ anchors it at the end.',
      ),
      q(
        'w7-welcome-2',
        'Why write regex patterns as raw strings, like r"\\d+"?',
        ['They run faster', 'Backslashes are passed through untouched instead of being interpreted by Python', 'Raw strings allow spaces', 'They turn digits into numbers'],
        1,
        'Raw strings avoid double-escaping backslashes.',
      ),
    ],
    {
      lecture: lecture('7', 'CS50P — Lecture 7: Regular Expressions', 'hy3sd9MOAcc'),
      resources: [
        { label: 'Lecture 7 notes', url: notes('7') },
        { label: 'Official Problem Set 7', url: pset('7') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),
  lesson(
    '7',
    '01',
    'basics',
    'Regex Basics',
    'Regex Basics',
    '11 min',
    'Use re.search, re.fullmatch, and the metacharacters . * + ? {m,n} to describe repetition and shape.',
    [
      {
        type: 'p',
        text: '`re.search(pattern, text)` returns a match object for the first occurrence of a pattern, or `None`. `re.fullmatch` requires the entire string to match.',
      },
      {
        type: 'table',
        headers: ['Symbol', 'Matches'],
        rows: [
          ['.', 'any single character except newline'],
          ['*', '0 or more of the previous item'],
          ['+', '1 or more of the previous item'],
          ['?', '0 or 1 of the previous item'],
          ['{3}', 'exactly 3 of the previous item'],
          ['{2,4}', 'between 2 and 4 of the previous item'],
        ],
      },
      {
        type: 'code',
        code: 'import re\n\nprint(bool(re.search(r"cat", "a cat")))       # True\nprint(bool(re.search(r"ca+t", "caat")))     # True\nprint(bool(re.fullmatch(r"hi!", "hi!")))     # True\nprint(bool(re.fullmatch(r"hi!", "hi! there"))) # False',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'search is not validation',
        text: 're.search(r"\\d{4}", text) is true for "1234xyz". Use fullmatch or anchors when you need the whole string to match.',
      },
    ],
    [
      q(
        'w7-basics-1',
        'Which quantifier means one or more of the previous item?',
        ['*', '+', '?', '{0}'],
        1,
        '+ requires at least one; * allows zero.',
      ),
      q(
        'w7-basics-2',
        'Which function fails when extra text appears around the pattern?',
        ['re.search', 're.fullmatch', 're.findall', 're.sub'],
        1,
        'fullmatch requires the whole string to match the pattern.',
      ),
    ],
    { practice: { file: 'week7/examples/basics.py', label: 'Try regex search' } },
  ),
  lesson(
    '7',
    '02',
    'classes',
    'Character Classes & Anchors',
    'Character Classes',
    '12 min',
    'Match sets of characters with [abc], ranges, \\d, \\w, \\s, and pin patterns to the start and end.',
    [
      {
        type: 'p',
        text: 'A character class is a set of allowed characters. `[abc]` matches one of a, b, or c. `[0-9]` matches a digit, and `[^0-9]` matches anything that is not a digit.',
      },
      {
        type: 'table',
        headers: ['Class', 'Matches'],
        rows: [
          ['\\d', 'a digit: 0–9'],
          ['\\D', 'not a digit'],
          ['\\w', 'a word character: letter, digit, underscore'],
          ['\\s', 'whitespace: space, tab, newline'],
          ['.', 'any character'],
        ],
      },
      {
        type: 'code',
        code: 'import re\n\nprint(bool(re.fullmatch(r"[A-Z]{2}", "CS")))      # True\nprint(bool(re.fullmatch(r"[A-Z]{2}", "Cs")))      # False\nprint(bool(re.fullmatch(r"\\d{3}-\\d{3}", "555-123"))) # True',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Inside a class, dot is literal',
        text: 'In `[.]` the dot matches only a dot. Outside a class, `.` matches any character and needs escaping as `\\.` to mean a literal dot.',
      },
      {
        type: 'code',
        code: 'pattern = r"^[a-z0-9_]+$"\nprint(bool(re.fullmatch(pattern, "snake_case_42")))',
      },
    ],
    [
      q(
        'w7-classes-1',
        'What does \\d match?',
        ['Any letter', 'Any digit', 'Any whitespace', 'A literal backslash'],
        1,
        '\\d is shorthand for [0-9].',
      ),
      q(
        'w7-classes-2',
        'Which pattern matches a string containing only lowercase letters and digits?',
        ['^[a-z0-9]+$', '[a-z0-9]', '.*', '\\w+'],
        0,
        'The anchors and + require the entire string to be one or more of those characters.',
      ),
    ],
    { practice: { file: 'week7/examples/classes.py', label: 'Try character classes' } },
  ),
  lesson(
    '7',
    '03',
    'groups',
    'Groups & Captures',
    'Groups & Captures',
    '12 min',
    'Use parentheses to group patterns, capture parts of a match, alternate options, and find every match.',
    [
      {
        type: 'p',
        text: 'Parentheses create a **group**. Groups let you apply quantifiers to a whole piece and extract the matched pieces with `.group(n)`.',
      },
      {
        type: 'code',
        code: 'import re\n\nmatch = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", "2024-06-15")\nif match:\n    print(match.group(1))  # 2024\n    print(match.group(2))  # 06\n    print(match.group(0))  # full match',
      },
      { type: 'h', text: 'Alternation and findall' },
      {
        type: 'code',
        code: 'import re\n\nprint(bool(re.search(r"cat|dog", "a dog")))     # True\nprint(re.findall(r"#\\w+", "hi #cs50 #python")) # ["#cs50", "#python"]',
      },
      {
        type: 'p',
        text: 'Use `(?:...)` for a **non-capturing** group when you only need grouping, not extraction. `re.findall` returns all matches; with one capture group, it returns the captured parts.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Greedy by default',
        text: 'Quantifiers are greedy: `.*` takes as much as it can while still letting the rest match. Make it lazy with `.*?` when needed.',
      },
    ],
    [
      q(
        'w7-groups-1',
        'What does match.group(0) return?',
        ['The first capture group', 'The entire matched text', 'The number of groups', 'The input string'],
        1,
        'group(0) is the whole match; numbered captures start at 1.',
      ),
      q(
        'w7-groups-2',
        'What does re.findall return?',
        ['A match object', 'A list of all matching strings', 'A boolean', 'The first match only'],
        1,
        'findall collects every non-overlapping match in a list.',
      ),
    ],
    { practice: { file: 'week7/examples/groups.py', label: 'Capture date parts' } },
  ),
  lesson(
    '7',
    '04',
    'validate',
    'Validating Real Input',
    'Validating Input',
    '13 min',
    'Combine regex with normalisation to validate IP addresses, URLs, and structured user input.',
    [
      {
        type: 'p',
        text: 'Validation is a two-step process: normalise the input, then demand a complete match. For email-like data or IP addresses, simple regex gets you far — but check ranges separately when the pattern is not regular.',
      },
      {
        type: 'code',
        code: 'import re\n\ndef is_ipv4(text):\n    parts = text.split(".")\n    if len(parts) != 4:\n        return False\n    for part in parts:\n        if not re.fullmatch(r"(0|[1-9]\\d{0,2})", part):\n            return False\n        if int(part) > 255:\n            return False\n    return True',
      },
      {
        type: 'p',
        text: 'The `(0|[1-9]\\d{0,2})` part rejects leading zeros except for `0` itself. Range checks like `<= 255` are often clearer in Python than in a giant regex.',
      },
      {
        type: 'code',
        code: 'pattern = r"^https?://(www\\.)?youtube\\.com/watch\\?v=[\\w-]+(&\\S+)?$"',
        caption: 'A simplified YouTube URL pattern.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Do not over-regex',
        text: 'If a rule needs arithmetic (like 0–255), split the string and use Python for the range check. Regex handles shape; code handles logic.',
      },
    ],
    [
      q(
        'w7-validate-1',
        'Should "127.0.0.01" be a valid IPv4 address?',
        ['Yes, because the number is 1', 'No, because 01 has a leading zero', 'Yes, if the max is under 255', 'Only for private IPs'],
        1,
        'IPv4 octets do not use leading zeros, so 01 is invalid.',
      ),
      q(
        'w7-validate-2',
        'Why use re.fullmatch for validation instead of re.search?',
        ['It is faster', 'It requires the whole string to match, rejecting extra text', 'It returns a list', 'It ignores case'],
        1,
        'Validation should reject strings with extra characters around the match.',
      ),
    ],
    { practice: { file: 'week7/examples/validate.py', label: 'Validate an IPv4 address' } },
  ),
  lesson(
    '7',
    '05',
    'sub',
    'Substitution & Extraction',
    'Substitution & Extraction',
    '11 min',
    'Transform text with re.sub, pull out structured values with findall, and split on patterns with re.split.',
    [
      {
        type: 'p',
        text: 'Regex is not just for yes/no questions. `re.sub` replaces matches, and `re.findall` pulls out every piece that matches a pattern.',
      },
      {
        type: 'code',
        code: 'import re\n\ntext = "Call 555-1234 or 555-5678"\nprint(re.sub(r"\\d{3}-\\d{4}", "[redacted]", text))\nprint(re.findall(r"\\d{3}-\\d{4}", text))',
      },
      {
        type: 'code',
        code: 'import re\n\nprint(re.split(r",\\s*", "red, green, blue"))  # ["red", "green", "blue"]',
      },
      {
        type: 'p',
        text: 'Backreferences in `re.sub` let you rearrange captured groups: `re.sub(r"(\\w+) (\\w+)", r"\\2 \\1", "Ada Lovelace")` produces `Lovelace Ada`.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Count optional',
        text: 'Pass `count=1` to re.sub to replace only the first match, or flags like `re.IGNORECASE` to ignore case.',
      },
    ],
    [
      q(
        'w7-sub-1',
        'Which call replaces each phone number with "[redacted]"?',
        ['re.findall(pattern, text)', 're.sub(pattern, "[redacted]", text)', 're.split(pattern, text)', 're.search(pattern, text)'],
        1,
        're.sub substitutes every match with the replacement string.',
      ),
      q(
        'w7-sub-2',
        'What does re.sub(r"(\\w+) (\\w+)", r"\\2 \\1", "Ada Lovelace") return?',
        ['Ada Lovelace', 'Lovelace Ada', 'Ada Ada', 'Nothing'],
        1,
        'The groups are reversed by the replacement pattern.',
      ),
    ],
    { practice: { file: 'week7/examples/substitute.py', label: 'Redact and rearrange text' } },
  ),
  lesson(
    '7',
    '06',
    'briefing',
    'Problem Set 7 Briefing',
    'Problem Set 7 Briefing',
    '8 min',
    'Plan three regex-powered programs: NUMB3RS, Watch on YouTube, and Working 9 to 5.',
    [
      {
        type: 'p',
        text: 'Each Problem Set 7 program validates or transforms a structured text format. Read the examples carefully: they define which edge cases the regex must accept and reject.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Core idea'],
        rows: [
          ['NUMB3RS', 'Validate four octets from 0 to 255 without leading zeros'],
          ['Watch on YouTube', 'Recognise valid YouTube watch and youtu.be URLs'],
          ['Working 9 to 5', 'Parse 12-hour times and print them in 24-hour form'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Build the pattern in pieces',
        text: 'Test one octet, one URL component, or one time first in the terminal. Then combine the pieces and run the full checks.',
      },
      {
        type: 'p',
        text: 'Keep prompts and output exactly as specified. Regex problems are graded on many inputs, so small normalisation choices like `.strip()` pay off.',
      },
    ],
    [
      q(
        'w7-briefing-1',
        'Which YouTube URL should be considered valid?',
        ['https://www.youtube.com/watch?v=abc123', 'https://vimeo.com/12345', 'https://youtube.com/playlist?list=abc', 'https://youtube.com/watch'],
        0,
        'A watch URL needs a video id in the v query parameter.',
      ),
      q(
        'w7-briefing-2',
        'What should Working 9 to 5 do with "12:00 AM to 12:00 PM"?',
        ['Leave it unchanged', 'Print "00:00 to 12:00"', 'Raise an error', 'Print "12:00 to 12:00"'],
        1,
        'Midnight is 00:00 in 24-hour time; noon is 12:00.',
      ),
    ],
    {
      resources: [
        { label: 'Official Problem Set 7', url: pset('7') },
        { label: 'Lecture 7 notes', url: notes('7') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),

  // ------------------------------------------------------------ Week 8
  lesson(
    '8',
    '00',
    'welcome',
    'Welcome to Week 8',
    'Welcome & Lecture',
    '15 min + lecture',
    'Move from functions to objects: bundle data and behaviour into classes that model the real world.',
    [
      {
        type: 'p',
        text: '**Object-oriented programming** lets you define your own types. A **class** is a blueprint; an **object** is an instance built from it. Methods are functions attached to objects.',
      },
      {
        type: 'code',
        code: 'class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self):\n        return f"Hello, {self.name}!"\n\n\nstudent = Student("Ada")\nprint(student.greet())',
      },
      {
        type: 'p',
        text: 'Classes shine when several values belong together and must obey rules — a bank account, a cookie jar, a playing card, a point in 2D space.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Objects in the wild',
        text: 'Every Python value is an object: strings have `.lower()`, lists have `.append()`, and files have `.read()`. You are about to design your own.',
      },
    ],
    [
      q(
        'w8-welcome-1',
        'What is the difference between a class and an object?',
        ['They are the same thing', 'A class is a blueprint; an object is an instance of it', 'An object contains many classes', 'A class can only hold strings'],
        1,
        'Student(...) builds an object from the Student class.',
      ),
      q(
        'w8-welcome-2',
        'What is self in a method?',
        ['The module name', 'A reference to the particular object the method was called on', 'A keyword that creates a class', 'The class name only'],
        1,
        'self lets methods read and change that object’s own attributes.',
      ),
    ],
    {
      lecture: lecture('8', 'CS50P — Lecture 8: Object-Oriented Programming', 'e4fwY9ZsxPw'),
      resources: [
        { label: 'Lecture 8 notes', url: notes('8') },
        { label: 'Official Problem Set 8', url: pset('8') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),
  lesson(
    '8',
    '01',
    'classes',
    'Classes & Objects',
    'Classes & Objects',
    '11 min',
    'Define classes with __init__, create objects, and understand self and attributes.',
    [
      {
        type: 'p',
        text: 'Define a class with the `class` keyword. The special method `__init__` runs when you create an object and sets up its attributes.',
      },
      {
        type: 'code',
        code: 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n\norigin = Point(0, 0)\nprint(origin.x, origin.y)',
      },
      {
        type: 'p',
        text: '`self.x = x` stores the argument on this particular object. Two objects have separate attributes; changing one does not change the other.',
      },
      {
        type: 'code',
        code: 'a = Point(1, 2)\nb = Point(3, 4)\na.x = 99\nprint(a.x, b.x)  # 99 3',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Do not forget self',
        text: 'Every instance method takes self as its first parameter. Python passes the object automatically when you call `origin.describe()`.',
      },
    ],
    [
      q(
        'w8-classes-1',
        'When does __init__ run?',
        ['Every time a method is called', 'When a new object is created', 'When the file is imported', 'Only if you call it manually'],
        1,
        '__init__ initialises the new instance.',
      ),
      q(
        'w8-classes-2',
        'How do you call the describe method on a Point object p?',
        ['describe(p)', 'p.describe()', 'Point.describe(p) only', 'self.describe()'],
        1,
        'Methods are called on the object with dot notation; Python passes p as self.',
      ),
    ],
    { practice: { file: 'week8/examples/point.py', label: 'Build a Point class' } },
  ),
  lesson(
    '8',
    '02',
    'instance',
    'Instance Variables & Methods',
    'Methods & State',
    '11 min',
    'Give objects behaviour, keep state consistent, and choose sensible attribute and method names.',
    [
      {
        type: 'p',
        text: 'Attributes store an object’s **state**; methods describe what it can **do**. Keep state private in spirit: change it through methods that enforce the rules.',
      },
      {
        type: 'code',
        code: 'class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def increment(self):\n        self.count += 1\n\n    def reset(self):\n        self.count = 0',
      },
      {
        type: 'p',
        text: 'Python has no true private attributes, but a leading underscore (`self._count`) signals “internal — do not touch from outside”.',
      },
      {
        type: 'code',
        code: 'clicker = Counter()\nclicker.increment()\nclicker.increment()\nprint(clicker.count)  # 2',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Methods that return self?',
        text: 'Methods that change state usually return `None`. Methods that compute a value return it, leaving the object unchanged.',
      },
    ],
    [
      q(
        'w8-instance-1',
        'Where is the Counter’s count stored?',
        ['In a global variable', 'On each object as an attribute', 'In the class name', 'In a list'],
        1,
        'self.count creates a separate attribute for every instance.',
      ),
      q(
        'w8-instance-2',
        'What does increment return in the example?',
        ['The new count', 'None', 'True', 'The object'],
        1,
        'It only mutates state and has no return statement.',
      ),
    ],
    { practice: { file: 'week8/examples/counter.py', label: 'Try a stateful Counter' } },
  ),
  lesson(
    '8',
    '03',
    'properties',
    'Properties & Validation',
    'Properties & Validation',
    '12 min',
    'Protect object state with properties and setters that reject invalid values by raising exceptions.',
    [
      {
        type: 'p',
        text: 'A `@property` exposes a method as if it were an attribute. A matching `@name.setter` runs whenever someone assigns to it, so you can validate values before storing them.',
      },
      {
        type: 'code',
        code: 'class Jar:\n    def __init__(self, capacity=12):\n        self.capacity = capacity\n        self._size = 0\n\n    @property\n    def capacity(self):\n        return self._capacity\n\n    @capacity.setter\n    def capacity(self, capacity):\n        if capacity < 0:\n            raise ValueError("Capacity cannot be negative")\n        self._capacity = capacity',
      },
      {
        type: 'p',
        text: 'The public name `capacity` is a property; the storage lives in `_capacity`. Validate in the setter, then every assignment is protected — including the one inside `__init__`.',
      },
      {
        type: 'code',
        code: 'jar = Jar(10)\nprint(jar.capacity)  # 10\ntry:\n    jar.capacity = -1\nexcept ValueError as error:\n    print(error)',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Getting recursion in a setter?',
        text: 'Inside the setter, assign to the underscored backing attribute (`self._capacity`), not to `self.capacity`, or you will call the setter forever.',
      },
    ],
    [
      q(
        'w8-properties-1',
        'Why use a property setter for capacity?',
        ['To make attribute access slower', 'To validate every value before it is stored', 'To make the attribute read-only', 'To avoid using __init__'],
        1,
        'The setter centralises validation for all assignments.',
      ),
      q(
        'w8-properties-2',
        'What should a setter assign to internally?',
        ['self.capacity', 'self._capacity', 'capacity', 'self.setter'],
        1,
        'The underscored backing attribute avoids calling the setter recursively.',
      ),
    ],
    { practice: { file: 'week8/examples/temperature.py', label: 'Validate a temperature property' } },
  ),
  lesson(
    '8',
    '04',
    'classmembers',
    'Class Variables & Methods',
    'Class Members',
    '10 min',
    'Share data across every instance with class variables, and create alternative constructors with class methods.',
    [
      {
        type: 'p',
        text: 'A **class variable** is defined on the class, not on each instance. All objects see the same value unless an instance overrides it.',
      },
      {
        type: 'code',
        code: 'class Student:\n    school = "CS50"\n\n    def __init__(self, name):\n        self.name = name\n\nprint(Student.school)          # CS50\nprint(Student("Ada").school)   # CS50',
      },
      {
        type: 'p',
        text: 'A `@classmethod` receives the class as its first argument (`cls`) instead of an instance. Use it for alternative constructors or operations on shared class data.',
      },
      {
        type: 'code',
        code: 'class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @classmethod\n    def from_fahrenheit(cls, fahrenheit):\n        return cls((fahrenheit - 32) * 5 / 9)\n\n\nprint(Temperature.from_fahrenheit(212).celsius)  # 100.0',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Instance vs class',
        text: 'Use an instance variable when each object needs its own data. Use a class variable for genuinely shared constants or counters.',
      },
    ],
    [
      q(
        'w8-classmembers-1',
        'What is the first parameter of a @classmethod?',
        ['self', 'cls', 'class', 'Nothing'],
        1,
        'cls refers to the class, so class methods can build new cls(...) instances.',
      ),
      q(
        'w8-classmembers-2',
        'Which is the best use for a class variable?',
        ['One cookie count per jar', 'A school name shared by all Student objects', 'A user’s password', 'The result of a sum'],
        1,
        'Data that is the same for every instance belongs on the class.',
      ),
    ],
    { practice: { file: 'week8/examples/class_members.py', label: 'Try a class method' } },
  ),
  lesson(
    '8',
    '05',
    'magic',
    'Magic Methods',
    'Magic Methods',
    '12 min',
    'Make your objects feel native with __str__, __repr__, __len__, and __eq__, and know when each is called.',
    [
      {
        type: 'p',
        text: 'Python calls special “dunder” methods to integrate your classes with built-in operations. `print(obj)` calls `__str__`; `len(obj)` calls `__len__`; `a == b` calls `__eq__`.',
      },
      {
        type: 'table',
        headers: ['Method', 'Triggered by'],
        rows: [
          ['__str__', 'str(obj), print(obj)'],
          ['__repr__', 'repr(obj), debugging'],
          ['__len__', 'len(obj)'],
          ['__eq__', 'obj1 == obj2'],
          ['__iter__', 'for x in obj'],
        ],
      },
      {
        type: 'code',
        code: 'class Jar:\n    def __init__(self, capacity=12):\n        self.capacity = capacity\n        self._cookies = 0\n\n    def __str__(self):\n        return "🍪" * self._cookies\n\n    def __len__(self):\n        return self._cookies',
      },
      {
        type: 'p',
        text: 'For comparison, return `NotImplemented` when the other object is a different type so Python can try the other side.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'One obvious behavior',
        text: '`len(obj)` should be a count, `str(obj)` should be human-readable, and `repr(obj)` should help a developer debug. Do not hide surprises in magic methods.',
      },
    ],
    [
      q(
        'w8-magic-1',
        'Which method makes print(jar) show a cookie emoji string?',
        ['__len__', '__str__', '__eq__', '__init__'],
        1,
        'print falls back to __str__ for display.',
      ),
      q(
        'w8-magic-2',
        'Which method lets you use len(jar)?',
        ['__size__', '__len__', '__count__', '__str__'],
        1,
        '__len__ must return a non-negative integer.',
      ),
    ],
    { practice: { file: 'week8/examples/vector.py', label: 'Try magic methods on a Vector' } },
  ),
  lesson(
    '8',
    '06',
    'briefing',
    'Problem Set 8 Briefing',
    'Problem Set 8 Briefing',
    '8 min',
    'Plan the two Week 8 problems: Seasons of Love and Cookie Jar.',
    [
      {
        type: 'p',
        text: 'Week 8’s problems are compact but strict. Seasons of Love practises date arithmetic and pluralisation; Cookie Jar is a full class with validation.',
      },
      {
        type: 'table',
        headers: ['Problem', 'Core idea'],
        rows: [
          ['Seasons of Love', 'Subtract two dates, convert to whole minutes, pluralise correctly'],
          ['Cookie Jar', 'Jar class with capacity, size, deposit, withdraw, and a cookie string'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Cookie Jar semantics',
        text: 'Track cookies with a private counter and expose a `size` property. Deposit and withdraw should raise ValueError when they would break the capacity rules.',
      },
      {
        type: 'p',
        text: 'For Seasons of Love, use `datetime.date.fromisoformat` or `datetime.strptime`. Remember to ask for both dates and print the absolute number of minutes, using "minute" only when the answer is 1.',
      },
    ],
    [
      q(
        'w8-briefing-1',
        'What should Jar.withdraw(1) do when the jar is empty?',
        ['Return None', 'Raise ValueError', 'Add a cookie', 'Print an error'],
        1,
        'Withdrawing more cookies than exist must raise ValueError.',
      ),
      q(
        'w8-briefing-2',
        'How many minutes are between 2020-01-01 and 2020-01-02?',
        ['24', '60', '1440', '86400'],
        2,
        'One day is 24 × 60 = 1440 minutes.',
      ),
    ],
    {
      resources: [
        { label: 'Official Problem Set 8', url: pset('8') },
        { label: 'Lecture 8 notes', url: notes('8') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),

  // ------------------------------------------------------------ Week 9
  lesson(
    '9',
    '00',
    'welcome',
    'Welcome to Week 9',
    'Welcome & Lecture',
    '15 min + lecture',
    'Explore Python’s extras — sets, globals, type hints, and argparse — then build your final project.',
    [
      {
        type: 'p',
        text: 'The last week is a tour of tools that make larger programs easier to write and maintain. Each is small; together they round out your Python fluency.',
      },
      {
        type: 'list',
        items: [
          '**sets** for fast membership and removing duplicates',
          '**global** and constants for module-wide state',
          '**type hints** and `mypy` for catching type mistakes before runtime',
          '**argparse** for friendly command-line tools',
        ],
      },
      {
        type: 'p',
        text: 'After this week, complete the **Final Project**: a program of your own design that uses what you learned across the course.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Finish strong',
        text: 'The best final projects solve a small problem you actually have. Start narrow, finish it, then add polish.',
      },
    ],
    [
      q(
        'w9-welcome-1',
        'Which collection automatically removes duplicates?',
        ['list', 'dict', 'set', 'tuple'],
        2,
        'A set stores unique elements and supports fast membership tests.',
      ),
      q(
        'w9-welcome-2',
        'What is a type hint for?',
        ['Converting values at runtime', 'Documenting expected types and enabling static checks', 'Making Python run faster', 'Enforcing types at runtime'],
        1,
        'Type hints are checked by tools such as mypy; Python does not enforce them at runtime.',
      ),
    ],
    {
      lecture: lecture('9', 'CS50P — Lecture 9: Et Cetera', '6pgodt1mezg'),
      resources: [
        { label: 'Lecture 9 notes', url: notes('9') },
        { label: 'Final Project', url: pset('9') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),
  lesson(
    '9',
    '01',
    'sets',
    'Sets & Set Operations',
    'Sets & Set Operations',
    '10 min',
    'Use sets for uniqueness and fast lookups, and combine them with union, intersection, and difference.',
    [
      {
        type: 'p',
        text: 'A `set` is an unordered collection of unique values. Adding a duplicate is a no-op, and membership testing is fast.',
      },
      {
        type: 'code',
        code: 's = set()\ns.add(1)\ns.add(2)\ns.add(2)\nprint(s)        # {1, 2}\nprint(2 in s)   # True',
      },
      {
        type: 'table',
        headers: ['Expression', 'Meaning'],
        rows: [
          ['a | b', 'union — everything in either set'],
          ['a & b', 'intersection — only in both'],
          ['a - b', 'difference — in a but not b'],
          ['a ^ b', 'symmetric difference — in one, not both'],
          ['a <= b', 'is a a subset of b?'],
        ],
      },
      {
        type: 'code',
        code: 'python_crew = {"Ada", "Grace", "Alan"}\nmath_crew = {"Alan", "Katherine"}\nprint(python_crew & math_crew)  # {"Alan"}',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Sets are unordered',
        text: 'Never rely on the order in which a set prints. Sort it first if you need stable display: `sorted(s)`.',
      },
    ],
    [
      q(
        'w9-sets-1',
        'What does len({1, 2, 2, 3}) return?',
        ['4', '3', '2', '1'],
        1,
        'Duplicates collapse, leaving three unique elements.',
      ),
      q(
        'w9-sets-2',
        'Which operator gives values that appear in both sets?',
        ['|', '&', '-', '^'],
        1,
        '& is set intersection.',
      ),
    ],
    { practice: { file: 'week9/examples/sets.py', label: 'Try set operations' } },
  ),
  lesson(
    '9',
    '02',
    'globals',
    'Globals & Constants',
    'Globals & Constants',
    '11 min',
    'Understand the global keyword, avoid accidental shared state, and use UPPER_CASE constants where they belong.',
    [
      {
        type: 'p',
        text: 'A variable defined at the top level of a module is global. Functions can **read** it without extra syntax, but assigning to it needs the `global` keyword — a hint that you should think twice.',
      },
      {
        type: 'code',
        code: 'count = 0\n\ndef increment():\n    global count\n    count += 1\n\nincrement()\nprint(count)  # 1',
        caption: 'This works, but passing and returning state is usually clearer.',
      },
      {
        type: 'p',
        text: 'Constants are global values that should not change. Name them in `UPPER_CASE` to signal intent.',
      },
      {
        type: 'code',
        code: 'SPEED_OF_LIGHT = 299_792_458\n\ndef metres_travelled(seconds):\n    return SPEED_OF_LIGHT * seconds',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Global variables are shared state',
        text: 'Every function sees the same global, so tests and multiple calls can interfere. Prefer arguments and return values unless something is truly module-wide.',
      },
    ],
    [
      q(
        'w9-globals-1',
        'What keyword lets a function assign to a module-level variable?',
        ['static', 'global', 'export', 'self'],
        1,
        'global declares that the name refers to the module-level binding.',
      ),
      q(
        'w9-globals-2',
        'Why write constants in UPPER_CASE?',
        ['Python requires it', 'It signals that the value should not change', 'It makes them faster', 'It makes them private'],
        1,
        'The naming convention communicates intent.',
      ),
    ],
    { practice: { file: 'week9/examples/globals.py', label: 'Try a global counter' } },
  ),
  lesson(
    '9',
    '03',
    'types',
    'Type Hints & mypy',
    'Type Hints & mypy',
    '11 min',
    'Annotate function signatures with type hints and use mypy to catch type errors before your program runs.',
    [
      {
        type: 'p',
        text: 'Type hints document what a function expects and returns. Python does not enforce them at runtime, but static checkers like `mypy` read them and flag potential mistakes.',
      },
      {
        type: 'code',
        code: 'def greet(name: str) -> str:\n    return f"Hello, {name}!"\n\ndef average(values: list[float]) -> float:\n    return sum(values) / len(values)',
      },
      {
        type: 'p',
        text: 'Hints can use built-in types, unions with `|`, and `Optional` for values that might be `None`. They make editors smarter too.',
      },
      {
        type: 'code',
        code: 'def find_user(name: str) -> str | None:\n    users = {"ada": "Ada Lovelace"}\n    return users.get(name.lower())',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Run mypy',
        text: 'Use `python -m pip install mypy` and then `mypy file.py`. Treat its feedback as a design conversation, not a personal attack.',
      },
    ],
    [
      q(
        'w9-types-1',
        'What does def double(n: int) -> int mean?',
        ['n must be an int at runtime', 'n is intended to be an int and the function returns an int', 'n will be converted to an int', 'The function has two parameters'],
        1,
        'Hints document types; Python does not enforce them at runtime.',
      ),
      q(
        'w9-types-2',
        'Which return hint means a string or None?',
        ['str', 'str | None', 'None', 'Optional[str, None]'],
        1,
        'The vertical bar is a union type.',
      ),
    ],
    { practice: { file: 'week9/examples/types.py', label: 'Try type hints' } },
  ),
  lesson(
    '9',
    '04',
    'argparse',
    'argparse Revisited',
    'argparse Revisited',
    '10 min',
    'Design polished CLIs with subcommands, helpful errors, and sensible defaults using argparse.',
    [
      {
        type: 'p',
        text: 'Week 4 introduced the basics. A polished CLI gives users a usage message, validates values, and supports flags that make the tool convenient.',
      },
      {
        type: 'code',
        code: 'import argparse\n\nparser = argparse.ArgumentParser(prog="notes", description="Save short notes")\nparser.add_argument("text", help="the note to save")\nparser.add_argument("-f", "--file", default="notes.txt", help="where to save")\nargs = parser.parse_args()\n\nwith open(args.file, "a", encoding="utf-8") as handle:\n    handle.write(args.text + "\\n")',
      },
      {
        type: 'p',
        text: 'Subcommands are useful when one tool has multiple actions. Define a subparser for each action and dispatch based on its name.',
      },
      {
        type: 'code',
        code: 'subparsers = parser.add_subparsers(dest="command")\nadd_parser = subparsers.add_parser("add")\nadd_parser.add_argument("note")',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Good errors',
        text: 'Use `parser.error("message")` for invalid combinations. argparse prints your message plus usage and exits with status 2.',
      },
    ],
    [
      q(
        'w9-argparse-1',
        'Which method is intended for invalid option combinations?',
        ['parser.error()', 'parser.exit()', 'parser.print()', 'parser.reject()'],
        0,
        'parser.error prints a message and usage, then exits.',
      ),
      q(
        'w9-argparse-2',
        'What is a subparser used for?',
        ['Parsing CSV files', 'Adding separate commands such as add and list to one CLI', 'Creating classes', 'Validating regexes'],
        1,
        'Subparsers give a tool multiple named actions.',
      ),
    ],
    { practice: { file: 'week9/examples/argparse_demo.py', label: 'Try a small CLI' } },
  ),
  lesson(
    '9',
    '05',
    'polish',
    'Polishing Your Project',
    'Polishing Your Project',
    '12 min',
    'Turn a working script into a project: clean structure, docstrings, requirements, a README, and tests.',
    [
      {
        type: 'p',
        text: 'A finished project is more than working code. Future-you (and anyone who reads it) needs to know what it is and how to run it.',
      },
      {
        type: 'list',
        items: [
          '**README.md** — what it does, how to install, how to run, example input/output.',
          '**requirements.txt** — third-party packages, one per line, pinned when possible.',
          '**Small modules** — put reusable logic in functions and separate the CLI from core behavior.',
          '**Docstrings** — a one-line description for each public function.',
          '**Tests** — cover normal cases and tricky edge cases.',
          '**No secrets** — never hard-code API keys or passwords in your repository.',
        ],
      },
      {
        type: 'code',
        code: 'def score(answers: list[str], correct: str) -> float:\n    """Return the percentage of answers that match the correct response."""\n    if not answers:\n        return 0.0\n    hits = sum(1 for answer in answers if answer == correct)\n    return 100 * hits / len(answers)',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Secrets do not belong in files',
        text: 'If your project calls an API, read the key from an environment variable and document it in README. Never commit a real key.',
      },
    ],
    [
      q(
        'w9-polish-1',
        'What should a good README include?',
        ['Only the author’s name', 'What the project does and how to run it', 'All source code', 'A list of every Python built-in'],
        1,
        'A README helps someone else run your project without guessing.',
      ),
      q(
        'w9-polish-2',
        'Where should an API key be stored for a project?',
        ['In the README', 'Hard-coded in the source', 'In an environment variable', 'In a public issue'],
        2,
        'Environment variables keep secrets out of source files.',
      ),
    ],
    { practice: { file: 'week9/examples/project_plan.py', label: 'Draft your project plan' } },
  ),
  lesson(
    '9',
    '06',
    'briefing',
    'Final Project Briefing',
    'Final Project Briefing',
    '10 min',
    'Choose a project you care about, scope it tightly, and ship a finished, tested, documented program.',
    [
      {
        type: 'p',
        text: 'The Final Project is your chance to build something useful. There is no fixed spec — the goal is a complete, original program that demonstrates what you learned.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Pick a small, concrete problem** — a habit tracker, flashcard quiz, budget calculator, recipe scaler, or text game.',
          '**List the inputs and outputs** — what does the user provide, and what is the result?',
          '**Split into functions or classes** — each with one clear responsibility.',
          '**Write the core first** without polish, then test edge cases.',
          '**Add a CLI** with argparse or a clear prompt loop.',
          '**Document** how to run it and what you tested.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Notice: a capstone in this studio',
        text: 'The studio task is marked complete manually when you decide your project is done. On the official site, submit through `submit50` after reading the Final Project requirements.',
      },
      {
        type: 'p',
        text: 'When you are finished, revisit the fundamentals: functions, loops, exceptions, files, tests, and classes. You now have the tools to keep building on your own.',
      },
    ],
    [
      q(
        'w9-briefing-1',
        'What is the best first step for a final project?',
        ['Write a test suite for every possible feature', 'Choose a small problem and write down its inputs and outputs', 'Add keyboard shortcuts', 'Pick a colour scheme'],
        1,
        'A concrete scope keeps the project finishable.',
      ),
      q(
        'w9-briefing-2',
        'When is your project ready to mark complete?',
        ['As soon as it compiles', 'When it works for realistic inputs, handles edge cases, and is documented', 'When it has 1000 lines', 'When it uses every library'],
        1,
        'Finished means correct, tested, and understandable to others.',
      ),
    ],
    {
      resources: [
        { label: 'Official Final Project', url: pset('9') },
        { label: 'Lecture 9 notes', url: notes('9') },
        { label: 'CS50P course home', url: COURSE_HOME },
      ],
    },
  ),
];
