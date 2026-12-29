import type { Problem } from './problems';

const FRANK_STARTER = `FONT = {
    'A': ['01110', '10001', '11111', '10001', '10001'],
    'B': ['11110', '10001', '11110', '10001', '11110'],
    'C': ['01111', '10000', '10000', '10000', '01111'],
    'D': ['11110', '10001', '10001', '10001', '11110'],
    'E': ['11111', '10000', '11110', '10000', '11111'],
    'F': ['11111', '10000', '11110', '10000', '10000'],
    'G': ['01111', '10000', '10111', '10001', '01111'],
    'H': ['10001', '10001', '11111', '10001', '10001'],
    'I': ['11111', '00100', '00100', '00100', '11111'],
    'J': ['00111', '00010', '00010', '10010', '01100'],
    'K': ['10001', '10010', '11100', '10010', '10001'],
    'L': ['10000', '10000', '10000', '10000', '11111'],
    'M': ['10001', '11011', '10101', '10001', '10001'],
    'N': ['10001', '11001', '10101', '10011', '10001'],
    'O': ['01110', '10001', '10001', '10001', '01110'],
    'P': ['11110', '10001', '11110', '10000', '10000'],
    'Q': ['01110', '10001', '10101', '10010', '01101'],
    'R': ['11110', '10001', '11110', '10010', '10001'],
    'S': ['01111', '10000', '01110', '00001', '11110'],
    'T': ['11111', '00100', '00100', '00100', '00100'],
    'U': ['10001', '10001', '10001', '10001', '01110'],
    'V': ['10001', '10001', '10001', '01010', '00100'],
    'W': ['10001', '10001', '10101', '11011', '10001'],
    'X': ['10001', '01010', '00100', '01010', '10001'],
    'Y': ['10001', '01010', '00100', '00100', '00100'],
    'Z': ['11111', '00001', '00010', '00100', '11111'],
    '0': ['01110', '10001', '10011', '10101', '01110'],
    '1': ['00100', '01100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00010', '00100', '11111'],
    '3': ['01110', '10001', '00110', '10001', '01110'],
    '4': ['10010', '10010', '11111', '00010', '00010'],
    '5': ['11111', '10000', '11110', '00001', '11110'],
    ' ': ['00000', '00000', '00000', '00000', '00000'],
}


def render(text):
    # TODO: build 5 rows. For each row, map each letter's 0/1
    # glyph row to spaces/blocks (\u2588), join letters with a
    # single space, then join the five rows with newlines.
    pass
`;

const EMOJI_STARTER = `EMOJI = {
    ":earth_asia:": "🌏",
    ":thumbs_up:": "👍",
    ":smile:": "😊",
    ":joy:": "😂",
    ":rocket:": "🚀",
    ":heart:": "❤",
}


def main():
    text = input("Input: ")
    # TODO: replace each known alias with its emoji and print the result.
    print(text)


main()
`;

const COOKIE_STARTER = `class Jar:
    def __init__(self, capacity=12):
        # TODO: validate capacity and set up private state
        pass

    def __str__(self):
        # TODO: return one cookie emoji for each cookie
        pass

    def deposit(self, n):
        # TODO: add n cookies or raise ValueError
        pass

    def withdraw(self, n):
        # TODO: remove n cookies or raise ValueError
        pass

    @property
    def capacity(self):
        pass

    @property
    def size(self):
        pass
`;

export const REST_PROBLEMS: Problem[] = [
  // ------------------------------------------------------------ Week 1
  {
    id: 'deep',
    week: '1',
    title: 'Deep Thought',
    tagline: 'What is the Answer to the Great Question?',
    difficulty: 'Warm-up',
    estimate: '8 min',
    entry: 'week1/deep/deep.py',
    overview: [
      'Deep Thought has been working on the Answer to the Great Question of Life, the Universe, and Everything. Write a program that accepts the answer from the user and tells them whether they are right.',
      'The program should be forgiving: accept `42`, `forty-two`, and `forty two`, regardless of capitalisation or surrounding whitespace.',
    ],
    requirements: [
      'Write your program in deep.py.',
      'Prompt the user for an answer.',
      'Print `Yes` if the answer is 42 (in any of the three accepted forms).',
      'Print `No` otherwise, with exactly that spelling.',
    ],
    examples: [
      { input: '42', output: 'Yes' },
      { input: 'forty-two', output: 'Yes' },
      { input: 'forty two', output: 'Yes' },
      { input: '41', output: 'No' },
    ],
    hints: [
      'Normalise first: `answer = input(...).strip().lower()`.',
      'Check membership in a list or set: `if answer in ["42", "forty-two", "forty two"]`.',
      'Do not print the question again; just `Yes` or `No`.',
    ],
    starter: `# Deep Thought
# TODO: prompt for the answer and print Yes or No.


def main():
    answer = input("What is the Answer to the Great Question of Life, the Universe, and Everything? ")
    pass


main()
`,
    checks: [
      { kind: 'cli', name: '42 is accepted', input: '42\n', expected: 'Yes' },
      { kind: 'cli', name: 'forty-two is accepted', input: 'forty-two\n', expected: 'Yes' },
      { kind: 'cli', name: 'forty two is accepted', input: 'forty two\n', expected: 'Yes' },
      { kind: 'cli', name: 'Surrounding spaces are ignored', input: '  42  \n', expected: 'Yes' },
      { kind: 'cli', name: '41 is rejected', input: '41\n', expected: 'No' },
      { kind: 'cli', name: 'Nonsense is rejected', input: 'What?\n', expected: 'No' },
    ],
  },
  {
    id: 'bank',
    week: '1',
    title: 'Home Federal Savings Bank',
    tagline: 'Hello, hello… how much does that greeting cost?',
    difficulty: 'Warm-up',
    estimate: '8 min',
    entry: 'week1/bank/bank.py',
    overview: [
      'Home Federal Savings Bank has a friendly greeting policy. Write a program that prompts the user for a greeting and prints the matching response.',
      'If the greeting starts with “hello”, output `Hello, $0`. If it starts with an “h” (but not “hello”), output `Hello, $20`. Otherwise output `Hello, $100`.',
    ],
    requirements: [
      'Write your program in bank.py.',
      'Prompt for a greeting with input().',
      'Ignore leading whitespace and capitalisation.',
      'Print exactly `Hello, $0`, `Hello, $20`, or `Hello, $100`.',
    ],
    examples: [
      { input: 'Hello', output: 'Hello, $0' },
      { input: 'How are you?', output: 'Hello, $20' },
      { input: 'What’s happening?', output: 'Hello, $100' },
    ],
    hints: [
      '`greeting = input("Greeting: ").strip().lower()`.',
      'Use `startswith("hello")` first, then `startswith("h")` in an `elif`.',
      '`hi` starts with h, so it earns $20.',
    ],
    starter: `# Home Federal Savings Bank
# TODO: prompt for a greeting and print the right dollar amount.


def main():
    greeting = input("Greeting: ")
    pass


main()
`,
    checks: [
      { kind: 'cli', name: 'Hello earns $0', input: 'Hello\n', expected: 'Hello, $0' },
      { kind: 'cli', name: 'Hello, Newman earns $0', input: 'Hello, Newman\n', expected: 'Hello, $0' },
      { kind: 'cli', name: 'How you doing? earns $20', input: 'How you doing?\n', expected: 'Hello, $20' },
      { kind: 'cli', name: 'What is up earns $100', input: 'What is up?\n', expected: 'Hello, $100' },
      { kind: 'cli', name: 'Uppercase HELLO earns $0', input: 'HELLO\n', expected: 'Hello, $0' },
      { kind: 'cli', name: 'Leading space is ignored', input: '  hello\n', expected: 'Hello, $0' },
    ],
  },
  {
    id: 'extensions',
    week: '1',
    title: 'File Extensions',
    tagline: 'Even computer files have a type.',
    difficulty: 'Warm-up',
    estimate: '10 min',
    entry: 'week1/extensions/extensions.py',
    overview: [
      'Write a program that prompts the user for the name of a file and outputs its media type based on its extension, ignoring case.',
      'If the file has no extension or an unknown one, output `application/octet-stream`.',
    ],
    requirements: [
      'Write your program in extensions.py.',
      'Handle .gif, .jpg, .jpeg, .png, .pdf, .txt, and .zip.',
      'Ignore capitalisation of the extension.',
      'Use the last extension for names like archive.tar.gz.',
    ],
    examples: [
      { input: 'happy.jpg', output: 'image/jpeg' },
      { input: 'document.pdf', output: 'application/pdf' },
      { input: 'README', output: 'application/octet-stream' },
    ],
    hints: [
      'Lowercase the name and take the part after the last dot: `filename.rsplit(".", 1)[-1]`.',
      'If there is no dot, use an empty extension.',
      'A dictionary mapping extension to MIME type keeps the code short.',
    ],
    starter: `# File Extensions
# TODO: prompt for a file name and print its media type.


def main():
    filename = input("File name: ").strip().lower()
    pass


main()
`,
    checks: [
      { kind: 'cli', name: 'GIF file', input: 'myfile.gif\n', expected: 'image/gif' },
      { kind: 'cli', name: 'JPG file', input: 'photo.jpg\n', expected: 'image/jpeg' },
      { kind: 'cli', name: 'JPEG file', input: 'photo.jpeg\n', expected: 'image/jpeg' },
      { kind: 'cli', name: 'PNG file', input: 'cat.png\n', expected: 'image/png' },
      { kind: 'cli', name: 'PDF file', input: 'document.pdf\n', expected: 'application/pdf' },
      { kind: 'cli', name: 'Text file', input: 'notes.txt\n', expected: 'text/plain' },
      { kind: 'cli', name: 'ZIP file', input: 'archive.zip\n', expected: 'application/zip' },
      { kind: 'cli', name: 'No extension', input: 'README\n', expected: 'application/octet-stream' },
      { kind: 'cli', name: 'Uppercase extension', input: 'PHOTO.GIF\n', expected: 'image/gif' },
      { kind: 'cli', name: 'Uses the final extension', input: 'my.file.txt\n', expected: 'text/plain' },
    ],
  },
  {
    id: 'interpreter',
    week: '1',
    title: 'Math Interpreter',
    tagline: 'One expression, four operators, no eval required.',
    difficulty: 'Warm-up',
    estimate: '10 min',
    entry: 'week1/interpreter/interpreter.py',
    overview: [
      'Write a program that prompts for an arithmetic expression with two numbers and one of `+`, `-`, `*`, or `/`, then prints the result.',
      'Print whole-number results without a decimal point, and fractional results normally.',
    ],
    requirements: [
      'Write your program in interpreter.py.',
      'Read three parts: number, operator, number.',
      'Convert both numbers to float.',
      'Print the result, formatted as an integer when it has no fractional part.',
    ],
    examples: [
      { input: '1 + 1', output: '2' },
      { input: '5 / 2', output: '2.5' },
      { input: '3 * 4', output: '12' },
    ],
    hints: [
      '`x, operator, y = expression.split()` gives you the three pieces.',
      'Use if/elif to pick the operator; avoid `eval()`.',
      '`result.is_integer()` checks whether to print `int(result)`.',
    ],
    starter: `# Math Interpreter
# TODO: prompt for an expression like "1 + 1" and print the result.


def main():
    expression = input("Expression: ").strip()
    pass


main()
`,
    checks: [
      { kind: 'cli', name: '1 + 1 is 2', input: '1 + 1\n', expected: '2' },
      { kind: 'cli', name: '2 - 3 is -1', input: '2 - 3\n', expected: '-1' },
      { kind: 'cli', name: '3 * 4 is 12', input: '3 * 4\n', expected: '12' },
      { kind: 'cli', name: '5 / 2 is 2.5', input: '5 / 2\n', expected: '2.5' },
      { kind: 'cli', name: '7 / 7 is 1', input: '7 / 7\n', expected: '1' },
    ],
  },
  {
    id: 'meal',
    week: '1',
    title: 'Meal Time',
    tagline: 'Is it breakfast, lunch, or dinner?',
    difficulty: 'Warm-up',
    estimate: '11 min',
    entry: 'week1/meal/meal.py',
    overview: [
      'Write a program that asks for a time in 24-hour `H:MM` or `HH:MM` format and prints `breakfast`, `lunch`, or `dinner` depending on the hour window.',
      'Breakfast is 7:00–8:00, lunch is 12:00–13:00, and dinner is 18:00–19:00. Both endpoints are inclusive.',
    ],
    requirements: [
      'Write your program in meal.py.',
      'Implement `convert(time)` to return the time in hours as a float.',
      'Use `convert` in `main` and print the correct meal.',
    ],
    examples: [
      { input: '7:30', output: 'breakfast' },
      { input: '12:00', output: 'lunch' },
      { input: '18:45', output: 'dinner' },
    ],
    hints: [
      'Split on `:` and compute `int(hours) + int(minutes) / 60`.',
      'Check ranges with `7 <= time <= 8`.',
      'The result of `convert` is a float in hours.',
    ],
    starter: `# Meal Time
# TODO: implement convert() and use it to pick the meal.


def main():
    time = input("What time is it? ")
    pass


def convert(time):
    pass


if __name__ == "__main__":
    main()
`,
    checks: [
      { kind: 'cli', name: '7:00 is breakfast', input: '7:00\n', expected: 'breakfast' },
      { kind: 'cli', name: '7:30 is breakfast', input: '7:30\n', expected: 'breakfast' },
      { kind: 'cli', name: '8:00 is breakfast', input: '8:00\n', expected: 'breakfast' },
      { kind: 'cli', name: '12:00 is lunch', input: '12:00\n', expected: 'lunch' },
      { kind: 'cli', name: '12:30 is lunch', input: '12:30\n', expected: 'lunch' },
      { kind: 'cli', name: '13:00 is lunch', input: '13:00\n', expected: 'lunch' },
      { kind: 'cli', name: '18:00 is dinner', input: '18:00\n', expected: 'dinner' },
      { kind: 'cli', name: '18:45 is dinner', input: '18:45\n', expected: 'dinner' },
      { kind: 'cli', name: '19:00 is dinner', input: '19:00\n', expected: 'dinner' },
    ],
  },

  // ------------------------------------------------------------ Week 4
  {
    id: 'emoji',
    week: '4',
    title: 'Emoji',
    tagline: 'Say it with a little colour.',
    difficulty: 'Warm-up',
    estimate: '10 min',
    entry: 'week4/emoji/emoji.py',
    overview: [
      'Write a program that replaces text aliases such as `:earth_asia:` with the matching emoji.',
      'This studio version uses the offline `EMOJI` map in the starter so it works without installing the third-party `emoji` package. On cs50.dev you can instead use `emoji.emojize(..., language="alias")`.',
    ],
    requirements: [
      'Write your program in emoji.py.',
      'Prompt for text with `Input: `.',
      'Replace every known alias from the EMOJI map.',
      'Leave unknown aliases and all other text untouched.',
    ],
    examples: [
      { input: 'hello, :earth_asia:', output: 'hello, 🌏' },
      { input: ':thumbs_up: :rocket:', output: '👍 🚀' },
    ],
    hints: [
      'Loop over `EMOJI.items()` and use `text.replace(alias, emoji)`.',
      'Looping through the dictionary after the input keeps the code simple.',
      'Unknown aliases like `:star:` should stay exactly as typed.',
    ],
    starter: EMOJI_STARTER,
    checks: [
      { kind: 'cli', name: 'Replaces earth_asia', input: 'hello, :earth_asia:\n', expected: 'hello, 🌏' },
      { kind: 'cli', name: 'Replaces several aliases', input: ':thumbs_up: :rocket:\n', expected: '👍 🚀' },
      { kind: 'cli', name: 'Plain text stays the same', input: 'no aliases here\n', expected: 'no aliases here' },
      { kind: 'cli', name: 'Replaces heart, smile, and joy', input: 'I :heart: :smile: :joy:\n', expected: 'I ❤ 😊 😂' },
      { kind: 'cli', name: 'Unknown alias stays literal', input: 'unknown :star: stays\n', expected: 'unknown :star: stays' },
    ],
  },
  {
    id: 'frank',
    week: '4',
    title: 'Frank, Ian and Glen’s Letters',
    tagline: 'Turn text into chunky banner art.',
    difficulty: 'Standard',
    estimate: '15 min',
    entry: 'week4/frank/frank.py',
    overview: [
      'Write a function that renders a word as five-row block-letter art using the `FONT` bitmap in the starter.',
      'This offline version replaces the third-party `pyfiglet` package so it runs in the studio. The real problem uses Figlet fonts and command-line arguments; here the checks focus on the rendering logic.',
    ],
    requirements: [
      'Implement `render(text)` in frank.py.',
      'For each of the five rows, convert every letter’s 0/1 glyph row to spaces/blocks (█).',
      'Join the glyph rows with one space between letters.',
      'Join the five rows with newlines. Uppercase the text first.',
    ],
    examples: [
      { input: 'render("HI")', output: '█   █ █████\n█   █   █  \n█████   █  \n█   █   █  \n█   █ █████' },
      { input: 'render("CS50")', output: ' ████  ████ █████  ███ \n█     █     █     █   █\n█      ███  ████  █  ██\n█         █     █ █ █ █\n ████ ████  ████   ███ ' },
    ],
    hints: [
      'For each row number 0–4, collect `FONT[letter][row]` for each letter.',
      'Replace `"1"` with `"█"` and `"0"` with `" "`.',
      '`" ".join(glyphs)` joins the letters in a row; `"\\n".join(rows)` joins the rows.',
    ],
    starter: FRANK_STARTER,
    checks: [
      {
        kind: 'functions',
        name: 'render("HI") draws H and I',
        cases: [
          {
            fn: 'render',
            args: ['HI'],
            expected: '█   █ █████\n█   █   █  \n█████   █  \n█   █   █  \n█   █ █████',
          },
        ],
      },
      {
        kind: 'functions',
        name: 'render("CS50") draws digits and letters',
        cases: [
          {
            fn: 'render',
            args: ['CS50'],
            expected: ' ████  ████ █████  ███ \n█     █     █     █   █\n█      ███  ████  █  ██\n█         █     █ █ █ █\n ████ ████  ████   ███ ',
          },
        ],
      },
      {
        kind: 'functions',
        name: 'render() uppercases and handles spaces',
        cases: [
          {
            fn: 'render',
            args: ['a b'],
            expected:
              ' ███        ████ \n█   █       █   █\n█████       ████ \n█   █       █   █\n█   █       ████ ',
          },
        ],
      },
    ],
  },
  {
    id: 'bitcoin',
    week: '4',
    title: 'Bitcoin Price Index',
    tagline: 'How many dollars is that in bitcoin?',
    difficulty: 'Standard',
    estimate: '12 min',
    entry: 'week4/bitcoin/bitcoin.py',
    overview: [
      'Write a program that converts an amount in bitcoin to US dollars using a reference exchange rate.',
      'This studio version uses a fixed offline rate so the checks are deterministic. The official problem fetches a live rate from an API.',
    ],
    requirements: [
      'Write your program in bitcoin.py.',
      'Use the `BTC_PRICE` constant from the starter (27,000 USD).',
      'Prompt for an amount with `Amount: `.',
      'Print the dollar value with commas and exactly four decimal places, e.g. `$54,000.0000`.',
    ],
    examples: [
      { input: '2', output: '$54,000.0000' },
      { input: '0.5', output: '$13,500.0000' },
    ],
    hints: [
      'Convert the input with `float()`.',
      'Multiply by `BTC_PRICE`.',
      'Format with `f"${amount * BTC_PRICE:,.4f}"`.',
    ],
    starter: `BTC_PRICE = 27000.0

# Bitcoin Price Index
# TODO: prompt for an amount and print the USD value.


def main():
    amount = float(input("Amount: "))
    pass


main()
`,
    checks: [
      { kind: 'cli', name: '2 BTC', input: '2\n', expected: '$54,000.0000' },
      { kind: 'cli', name: '0.5 BTC', input: '0.5\n', expected: '$13,500.0000' },
      { kind: 'cli', name: '1 BTC', input: '1\n', expected: '$27,000.0000' },
      { kind: 'cli', name: 'Fractional BTC', input: '0.125\n', expected: '$3,375.0000' },
    ],
  },
  {
    id: 'adieu',
    week: '4',
    title: 'Adieu, Adieu',
    tagline: 'Say goodbye to everyone you know.',
    difficulty: 'Standard',
    estimate: '12 min',
    entry: 'week4/adieu/adieu.py',
    overview: [
      'Write a program that reads names, one per line, until the user signals end-of-input, then prints a proper farewell list.',
      'Use the Oxford comma when there are three or more names: `Adieu, adieu, to Liesl, Friedrich, and Louisa`.',
    ],
    requirements: [
      'Write your program in adieu.py.',
      'Read names until EOFError.',
      'Print `Adieu, adieu, to ` followed by the formatted list.',
      'One name stays alone; two names use `and`; three or more use commas plus `, and` before the last name.',
    ],
    examples: [
      { input: 'Liesl', output: 'Adieu, adieu, to Liesl' },
      { input: 'Liesl\nFriedrich', output: 'Adieu, adieu, to Liesl and Friedrich' },
      { input: 'Liesl\nFriedrich\nLouisa', output: 'Adieu, adieu, to Liesl, Friedrich, and Louisa' },
    ],
    hints: [
      'Use a `while True` loop around `input("Name: ")` and catch `EOFError`.',
      'For three or more names: `", ".join(names[:-1]) + ", and " + names[-1]`.',
      'The prompt text is not echoed in checks, only your printed farewell matters.',
    ],
    starter: `# Adieu, Adieu
# TODO: read names until EOF and print the Oxford-comma farewell.


def main():
    names = []
    pass


if __name__ == "__main__":
    main()
`,
    checks: [
      { kind: 'cli', name: 'One name', input: 'Liesl\n', expected: 'Adieu, adieu, to Liesl' },
      {
        kind: 'cli',
        name: 'Two names use and',
        input: 'Liesl\nFriedrich\n',
        expected: 'Adieu, adieu, to Liesl and Friedrich',
      },
      {
        kind: 'cli',
        name: 'Three names use the Oxford comma',
        input: 'Liesl\nFriedrich\nLouisa\n',
        expected: 'Adieu, adieu, to Liesl, Friedrich, and Louisa',
      },
      {
        kind: 'cli',
        name: 'Four names use commas and and',
        input: 'Liesl\nFriedrich\nLouisa\nKurt\n',
        expected: 'Adieu, adieu, to Liesl, Friedrich, Louisa, and Kurt',
      },
    ],
  },
  {
    id: 'game',
    week: '4',
    title: 'Guessing Game',
    tagline: 'Too high, too low, just right.',
    difficulty: 'Standard',
    estimate: '15 min',
    entry: 'week4/game/game.py',
    overview: [
      'Write a number-guessing game. The player chooses a level (1, 2, or 3); the program picks a random target and responds to each guess until the player hits it.',
      'Level 1 uses a target from 1 to 100, level 2 uses 1 to 1,000, and level 3 uses 1 to 10,000.',
    ],
    requirements: [
      'Write your program in game.py.',
      'Prompt for `Level: ` and use `random.randint` to pick the target.',
      'Prompt for `Guess: ` repeatedly.',
      'Print `Too small!`, `Too large!`, or `Just right!` and stop when correct.',
    ],
    examples: [
      { input: 'Level: 1\nGuess: 50\nGuess: 42', output: 'Too small!\nToo small!\nJust right!' },
    ],
    hints: [
      'Use `while True:` and `return` or `break` when the guess is correct.',
      'The upper bound is `10 ** level`.',
      'Reject extra or invalid levels by exiting with an error message.',
    ],
    starter: `import random

# Guessing Game
# TODO: pick a level, choose a random target, and loop until guessed.


def main():
    level = int(input("Level: "))
    pass


main()
`,
    checks: [
      {
        kind: 'cli',
        name: 'The game ends when the target is guessed',
        input: `1\n${Array.from({ length: 100 }, (_, index) => index + 1).join('\n')}\n`,
        expected: 'Just right!',
        mode: 'contains',
      },
    ],
  },
  {
    id: 'professor',
    week: '4',
    title: 'Little Professor',
    tagline: 'Ten questions. Three chances each. No calculator.',
    difficulty: 'More comfortable',
    estimate: '18 min',
    entry: 'week4/professor/professor.py',
    overview: [
      'Write a little arithmetic teacher. Prompt for a level, ask ten randomly generated addition questions, and give up to three attempts for each.',
      'After three wrong answers to one question, show the correct answer and move on. Print the final score as `Score: X/10`.',
    ],
    requirements: [
      'Write your program in professor.py.',
      'Prompt for `Level: ` (1, 2, or 3) and generate ten integer expression questions.',
      'For each question, allow three tries; after three wrong answers print `EEE`.',
      'Print the total score at the end as `Score: X/10`.',
    ],
    examples: [
      {
        input: 'Level: 1\n0\n0\n0\n…',
        output: '4 + 7 = 0\n4 + 7 = 0\n4 + 7 = 0\nEEE\n…\nScore: 0/10',
      },
    ],
    hints: [
      'Write helpers `get_level()` and `generate_integer(level)`.',
      'The answer is the sum of two random integers, so you can check it directly.',
      'Use a `while attempts < 3` loop; print the correct sum after the third miss.',
    ],
    starter: `import random

# Little Professor
# TODO: 10 questions, 3 attempts each, and a score at the end.


def main():
    level = get_level()
    pass


def get_level():
    pass


def generate_integer(level):
    pass


if __name__ == "__main__":
    main()
`,
    checks: [
      {
        kind: 'cli',
        name: 'Game completes and prints a score',
        input: `1\n${'0\n'.repeat(45)}`,
        expected: 'Score: \\d+/10',
        mode: 'regex',
      },
    ],
  },

  // ------------------------------------------------------------ Week 5
  {
    id: 'twttr-test',
    week: '5',
    title: 'Testing my twttr',
    tagline: 'Remove vowels, one tested case at a time.',
    difficulty: 'Warm-up',
    estimate: '10 min',
    entry: 'week5/twttr/twttr.py',
    overview: [
      'Implement `shorten(word)` so it returns a copy of the text with all vowels (`A, E, I, O, U`, upper or lower) removed.',
      'The Week 5 goal is to verify every behaviour with tests. The studio checks test your function against the same tricky cases a good test suite should cover.',
    ],
    requirements: [
      'Write `shorten(word)` in twttr.py.',
      'Remove vowels in any case.',
      'Leave consonants, digits, punctuation, and spaces unchanged.',
      'Return an empty string when the input is all vowels.',
    ],
    examples: [
      { input: 'Twitter', output: 'Twttr' },
      { input: 'What’s your name?', output: 'Wht’s yr nm?' },
      { input: 'AEIOU', output: '' },
    ],
    hints: [
      'Use a loop over the characters and append when `char.lower() not in "aeiou"`.',
      'The function should return the result; do not print inside shorten.',
      'Test with uppercase, punctuation, and the empty string.',
    ],
    starter: `# Testing my twttr
# TODO: return word with A, E, I, O, U removed.


def shorten(word):
    pass
`,
    checks: [
      {
        kind: 'functions',
        name: 'shorten removes vowels',
        cases: [
          { fn: 'shorten', args: ['Twitter'], expected: 'Twttr' },
          { fn: 'shorten', args: ['What’s your name?'], expected: 'Wht’s yr nm?' },
          { fn: 'shorten', args: ['CS50'], expected: 'CS50' },
          { fn: 'shorten', args: ['PYTHON'], expected: 'PYTHN' },
          { fn: 'shorten', args: ['AEIOU'], expected: '' },
          { fn: 'shorten', args: ['Hello, World!'], expected: 'Hll, Wrld!' },
        ],
      },
    ],
  },
  {
    id: 'bank-test',
    week: '5',
    title: 'Back to the Bank',
    tagline: 'A value function worth testing.',
    difficulty: 'Warm-up',
    estimate: '10 min',
    entry: 'week5/bank/bank.py',
    overview: [
      'Return to the bank greeting, but this time implement a pure function `value(greeting)` rather than printing directly.',
      '`value` returns `0` for a greeting starting with “hello”, `20` for one starting with “h”, and `100` for everything else. It should normalise case and surrounding whitespace itself.',
    ],
    requirements: [
      'Write `value(greeting)` in bank.py.',
      'Return 0, 20, or 100.',
      'Handle mixed case and leading/trailing spaces.',
      'Do not print inside `value`.',
    ],
    examples: [
      { input: 'value("hello")', output: '0' },
      { input: 'value("hi")', output: '20' },
      { input: 'value("What" )', output: '100' },
    ],
    hints: [
      'Normalise once at the top: `g = greeting.strip().lower()`.',
      'Check `startswith("hello")` before `startswith("h")`.',
      'A function that returns a value is easier to test than one that prints.',
    ],
    starter: `# Back to the Bank
# TODO: return the greeting value: 0 for hello, 20 for h, 100 otherwise.


def value(greeting):
    pass
`,
    checks: [
      {
        kind: 'functions',
        name: 'value returns the bank amount',
        cases: [
          { fn: 'value', args: ['hello'], expected: 0 },
          { fn: 'value', args: ['hello, world'], expected: 0 },
          { fn: 'value', args: ['HELLO'], expected: 0 },
          { fn: 'value', args: ['hi'], expected: 20 },
          { fn: 'value', args: ['How are you?'], expected: 20 },
          { fn: 'value', args: ['What’s up?'], expected: 100 },
          { fn: 'value', args: ['  h  '], expected: 20 },
        ],
      },
    ],
  },
  {
    id: 'plates-test',
    week: '5',
    title: 'Re-requesting a Vanity Plate',
    tagline: 'Every rule deserves a test.',
    difficulty: 'Standard',
    estimate: '14 min',
    entry: 'week5/plates/plates.py',
    overview: [
      'Implement `is_valid(s)` for Massachusetts vanity plates again, this time focusing on all the boundary cases that testing reveals.',
      'A valid plate has 2–6 characters, starts with two letters, ends in letters or numbers (never a number in the middle), and contains only letters and digits.',
    ],
    requirements: [
      'Write `is_valid(s)` in plates.py.',
      'Return `True` for valid plates and `False` for invalid ones.',
      'Check length, starting letters, character set, and the number placement rule.',
      'The main program should still print Valid/Invalid.',
    ],
    examples: [
      { input: 'CS50', output: 'Valid' },
      { input: 'CS05', output: 'Invalid' },
      { input: 'AAA22A', output: 'Invalid' },
    ],
    hints: [
      'Check `s.isalnum()` to reject punctuation and spaces.',
      'Use `s[:2].isalpha()` for the starting letters.',
      'Once a digit appears, every remaining character must also be a digit.',
    ],
    starter: `def main():
    plate = input("Plate: ")
    if is_valid(plate):
        print("Valid")
    else:
        print("Invalid")


def is_valid(s):
    # TODO: apply all vanity plate rules
    pass


main()
`,
    checks: [
      {
        kind: 'functions',
        name: 'is_valid handles the plate rules',
        cases: [
          { fn: 'is_valid', args: ['CS50'], expected: true },
          { fn: 'is_valid', args: ['CS'], expected: true },
          { fn: 'is_valid', args: ['AAA222'], expected: true },
          { fn: 'is_valid', args: ['ECTO88'], expected: true },
          { fn: 'is_valid', args: ['NRVOUS'], expected: true },
          { fn: 'is_valid', args: ['AA'], expected: true },
          { fn: 'is_valid', args: ['AAA22A'], expected: false },
          { fn: 'is_valid', args: ['CS05'], expected: false },
          { fn: 'is_valid', args: ['CS50P'], expected: false },
          { fn: 'is_valid', args: ['CS50P2'], expected: false },
          { fn: 'is_valid', args: ['CS50?'], expected: false },
          { fn: 'is_valid', args: ['A'], expected: false },
          { fn: 'is_valid', args: ['ABCDEFG'], expected: false },
          { fn: 'is_valid', args: ['50'], expected: false },
          { fn: 'is_valid', args: ['1234'], expected: false },
        ],
      },
    ],
  },
  {
    id: 'refueling',
    week: '5',
    title: 'Refueling',
    tagline: 'Convert fractions, gauge tanks, raise the right errors.',
    difficulty: 'More comfortable',
    estimate: '18 min',
    entry: 'week5/fuel/fuel.py',
    overview: [
      'Write two functions that make the Fuel Gauge program testable: `convert(fraction)` turns `X/Y` into a percentage, and `gauge(percentage)` turns a percentage into `E`, `F`, or a rounded percent string.',
      'Invalid fractions raise `ValueError`; a zero denominator raises `ZeroDivisionError`; out-of-range gauge values raise `ValueError`.',
    ],
    requirements: [
      'Implement `convert(fraction)` and `gauge(percentage)` in fuel.py.',
      '`convert` returns an integer percentage rounded to the nearest whole number.',
      '`gauge` returns `E` for 1 or less, `F` for 99 or more, otherwise `"{n}%"`.',
      'Raise the specified exceptions for invalid input.',
    ],
    examples: [
      { input: 'convert("3/4")', output: '75' },
      { input: 'gauge(100)', output: 'F' },
      { input: 'gauge(0)', output: 'E' },
    ],
    hints: [
      'Split on `/` and convert both parts with `int()`.',
      'Raise `ZeroDivisionError` yourself when the denominator is 0.',
      'Check `x > y` or negative values in `convert`.',
    ],
    starter: `# Refueling
# TODO: implement convert() and gauge() with proper exceptions.


def main():
    fraction = input("Fraction: ")
    percentage = convert(fraction)
    print(gauge(percentage))


def convert(fraction):
    pass


def gauge(percentage):
    pass


if __name__ == "__main__":
    main()
`,
    checks: [
      {
        kind: 'functions',
        name: 'convert handles valid fractions',
        cases: [
          { fn: 'convert', args: ['3/4'], expected: 75 },
          { fn: 'convert', args: ['1/4'], expected: 25 },
          { fn: 'convert', args: ['4/4'], expected: 100 },
          { fn: 'convert', args: ['0/4'], expected: 0 },
        ],
      },
      {
        kind: 'functions',
        name: 'convert raises for invalid fractions',
        cases: [
          { fn: 'convert', args: ['1/0'], throws: 'ZeroDivisionError' },
          { fn: 'convert', args: ['cat/dog'], throws: 'ValueError' },
          { fn: 'convert', args: ['5/4'], throws: 'ValueError' },
          { fn: 'convert', args: ['1.5/3'], throws: 'ValueError' },
        ],
      },
      {
        kind: 'functions',
        name: 'gauge formats and validates percentages',
        cases: [
          { fn: 'gauge', args: [75], expected: '75%' },
          { fn: 'gauge', args: [0], expected: 'E' },
          { fn: 'gauge', args: [100], expected: 'F' },
          { fn: 'gauge', args: [101], throws: 'ValueError' },
          { fn: 'gauge', args: [-1], throws: 'ValueError' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------ Week 6
  {
    id: 'lines',
    week: '6',
    title: 'Lines of Code',
    tagline: 'Count the lines that actually do something.',
    difficulty: 'Warm-up',
    estimate: '12 min',
    entry: 'week6/lines/lines.py',
    overview: [
      'Write a program that prompts for a Python file name and prints the number of lines of code it contains.',
      'Count only lines that contain code: ignore blank lines and lines whose first non-space character is `#`.',
    ],
    requirements: [
      'Write your program in lines.py.',
      'Prompt for a file name with `File: `.',
      'Open the file and count non-blank, non-comment lines.',
      'Print the integer count.',
    ],
    examples: [
      { input: 'sample.py', output: '3' },
      { input: 'blank.py', output: '0' },
    ],
    hints: [
      '`for line in file:` reads one line at a time.',
      '`stripped = line.strip()` lets you check for blank and `#`.',
      'Skip when `stripped == ""` or `stripped.startswith("#")`.',
    ],
    starter: `# Lines of Code
# TODO: prompt for a Python file and count its code lines.


def main():
    filename = input("File: ")
    pass


main()
`,
    checks: [
      { kind: 'cli', name: 'Counts code lines in sample.py', input: 'sample.py\n', expected: '3' },
      { kind: 'cli', name: 'Ignores comments and blanks in blank.py', input: 'blank.py\n', expected: '0' },
    ],
  },
  {
    id: 'pizza',
    week: '6',
    title: 'Pizza Py',
    tagline: 'From CSV row to a table that lines up.',
    difficulty: 'Standard',
    estimate: '14 min',
    entry: 'week6/pizza/pizza.py',
    overview: [
      'Write a program that prompts for a CSV menu file and prints a neatly aligned table.',
      'The first row of the CSV is the header. The first column is left-aligned; the price columns are right-aligned. Separate columns with two spaces.',
    ],
    requirements: [
      'Write your program in pizza.py.',
      'Prompt for the CSV file with `File: ` and read it with the csv module.',
      'Compute each column’s width from the longest value (including the header).',
      'Print the header and all rows with two spaces between columns.',
    ],
    examples: [
      {
        input: 'sicilian.csv',
        output: 'Sicilian Pizza   Small   Large\nCheese          $25.50  $39.95\nPepperoni       $27.50  $41.95',
      },
    ],
    hints: [
      'Read all rows with `list(csv.reader(file))`.',
      '`width = max(len(row[i]) for row in rows)` for each column.',
      'Format with `f"{row[0]:<{w[0]}}  {row[1]:>{w[1]}}  {row[2]:>{w[2]}}"`.',
    ],
    starter: `# Pizza Py
# TODO: read a CSV menu and print an aligned table.


def main():
    filename = input("File: ")
    pass


main()
`,
    checks: [
      {
        kind: 'cli',
        name: 'Prints the aligned Sicilian menu',
        input: 'sicilian.csv\n',
        expected:
          'Sicilian Pizza   Small   Large\nCheese          $25.50  $39.95\nPepperoni       $27.50  $41.95',
      },
    ],
  },
  {
    id: 'scourgify',
    week: '6',
    title: 'Scourgify',
    tagline: 'A little CSV cleaning spell.',
    difficulty: 'Standard',
    estimate: '15 min',
    entry: 'week6/scourgify/scourgify.py',
    overview: [
      'A student list stores names as “Last, First” in one column. Write a program that turns it into separate `first` and `last` columns.',
      'The studio version prompts for input and output file names, writes the cleaned CSV, and also prints the cleaned rows to the terminal so the checks can see the result.',
    ],
    requirements: [
      'Write your program in scourgify.py.',
      'Prompt for the input CSV with `Input file: ` and the output CSV with `Output file: `.',
      'Read the input with csv.DictReader and split the name on the first comma.',
      'Write `first,last,house` rows to the output file and print those rows to stdout.',
    ],
    examples: [
      {
        input: 'before.csv\nafter.csv',
        output: 'Hannah,Abbott,Gryffindor\nHarry,Potter,Gryffindor',
      },
    ],
    hints: [
      '`last, first = row["name"].split(", ")` after checking the format.',
      '`first = first.strip()` removes the extra space after the comma.',
      'For each row, print `f"{first},{last},{row[\'house\']}"`.',
    ],
    starter: `# Scourgify
# TODO: clean "Last, First" names from a CSV file.


def main():
    input_file = input("Input file: ")
    output_file = input("Output file: ")
    pass


main()
`,
    checks: [
      {
        kind: 'cli',
        name: 'Splits names and prints cleaned rows',
        input: 'before.csv\nafter.csv\n',
        expected: 'Hannah,Abbott,Gryffindor\nHarry,Potter,Gryffindor',
      },
    ],
  },
  {
    id: 'shirtificate',
    week: '6',
    title: 'CS50 Shirtificate',
    tagline: 'Put someone’s name on a shirt.',
    difficulty: 'Standard',
    estimate: '15 min',
    entry: 'week6/shirtificate/shirtificate.py',
    overview: [
      'Write a program that asks for a name and generates a shirt graphic with that name printed across it.',
      'This studio version writes an SVG shirt instead of a PDF, so it runs with only the standard library. On cs50.dev the official problem uses the third-party `fpdf2` package to create a PDF.',
    ],
    requirements: [
      'Write your program in shirtificate.py.',
      'Prompt for a name with `Name: `.',
      'Print a complete SVG document (`<svg ...>` to `</svg>`) that contains the text `CS50 Shirtificate` and the person’s name.',
      'Include a shirt-shaped rectangle or path so the output is recognisably a shirt.',
    ],
    examples: [
      {
        input: 'Ada',
        output: '<svg ...><rect .../><text ...>CS50 Shirtificate</text><text ...>Ada</text></svg>',
      },
    ],
    hints: [
      'An SVG is just text; build it with an f-string.',
      'Use `<text x="100" y="100" ...>CS50 Shirtificate</text>` for the title.',
      'Put the user’s name in a second `<text>` element.',
    ],
    starter: `# CS50 Shirtificate
# TODO: prompt for a name and print an SVG shirtificate.


def main():
    name = input("Name: ")
    pass


main()
`,
    checks: [
      { kind: 'cli', name: 'Outputs an SVG document', input: 'Ada\n', expected: '<svg', mode: 'contains' },
      {
        kind: 'cli',
        name: 'Includes the CS50 Shirtificate title',
        input: 'Ada\n',
        expected: 'CS50 Shirtificate',
        mode: 'contains',
      },
      { kind: 'cli', name: 'Includes the user’s name', input: 'Ada\n', expected: 'Ada', mode: 'contains' },
    ],
  },

  // ------------------------------------------------------------ Week 7
  {
    id: 'numb3rs',
    week: '7',
    title: 'NUMB3RS',
    tagline: 'Four octets, zero tolerance for bad IPs.',
    difficulty: 'Standard',
    estimate: '15 min',
    entry: 'week7/numb3rs/numb3rs.py',
    overview: [
      'Write a program that validates IPv4 addresses. Prompt for an address and print `IPv4` if it is valid or `Invalid` otherwise.',
      'Each of the four dot-separated numbers must be 0–255 and must not have leading zeros (except `0` itself).',
    ],
    requirements: [
      'Write your program in numb3rs.py.',
      'Implement `validate(ip)` using regular expressions.',
      'Return True for a valid IPv4 address and False otherwise.',
      'Print `IPv4` or `Invalid` from main.',
    ],
    examples: [
      { input: '127.0.0.1', output: 'IPv4' },
      { input: '1.2.3', output: 'Invalid' },
      { input: '256.1.1.1', output: 'Invalid' },
    ],
    hints: [
      '`re.fullmatch(r"(0|[1-9]\\d{0,2})", part)` rejects leading zeros.',
      'Check the range in Python: `if int(part) > 255: return False`.',
      'Make sure there are exactly four parts.',
    ],
    starter: `import re

# NUMB3RS
# TODO: validate an IPv4 address with a regular expression.


def main():
    ip = input("IPv4 Address: ")
    if validate(ip):
        print("IPv4")
    else:
        print("Invalid")


def validate(ip):
    pass


if __name__ == "__main__":
    main()
`,
    checks: [
      { kind: 'cli', name: 'Accepts 127.0.0.1', input: '127.0.0.1\n', expected: 'IPv4' },
      { kind: 'cli', name: 'Accepts 1.2.3.4', input: '1.2.3.4\n', expected: 'IPv4' },
      { kind: 'cli', name: 'Accepts all 255s', input: '255.255.255.255\n', expected: 'IPv4' },
      { kind: 'cli', name: 'Accepts all zeros', input: '0.0.0.0\n', expected: 'IPv4' },
      { kind: 'cli', name: 'Rejects missing octet', input: '1.2.3\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Rejects extra octet', input: '1.2.3.4.5\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Rejects 256', input: '256.1.1.1\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Rejects negatives', input: '1.2.3.-1\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Rejects leading zero', input: '1.2.3.01\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Rejects words', input: 'cat\n', expected: 'Invalid' },
    ],
  },
  {
    id: 'youtube',
    week: '7',
    title: 'Watch on YouTube',
    tagline: 'Not every URL is a watchable video.',
    difficulty: 'Standard',
    estimate: '15 min',
    entry: 'week7/youtube/youtube.py',
    overview: [
      'Write a program that prompts for a URL and prints `Valid` or `Invalid` depending on whether it points to a YouTube video.',
      'Accept `youtube.com/watch?v=ID` URLs (with or without `www.` and extra query parameters) and `youtu.be/ID` short links.',
    ],
    requirements: [
      'Write your program in youtube.py.',
      'Accept http or https, optional www, youtube.com/watch with a v parameter, and youtu.be short links.',
      'The video id must be non-empty and made of letters, digits, underscores, or hyphens.',
      'Reject playlists, other sites, and missing video ids.',
    ],
    examples: [
      { input: 'https://www.youtube.com/watch?v=qtN12vks7vs', output: 'Valid' },
      { input: 'https://youtu.be/qtN12vks7vs', output: 'Valid' },
      { input: 'https://www.youtube.com/playlist?list=abc', output: 'Invalid' },
    ],
    hints: [
      'Try matching the short host and the full host with separate patterns.',
      'Use `re.fullmatch` so trailing junk is rejected.',
      '`v=[\\w-]+` requires a non-empty video id.',
    ],
    starter: `import re

# Watch on YouTube
# TODO: validate a YouTube video URL.


def main():
    url = input("URL: ").strip()
    if validate(url):
        print("Valid")
    else:
        print("Invalid")


def validate(url):
    pass


if __name__ == "__main__":
    main()
`,
    checks: [
      { kind: 'cli', name: 'Full watch URL is valid', input: 'https://www.youtube.com/watch?v=qtN12vks7vs\n', expected: 'Valid' },
      { kind: 'cli', name: 'No www is valid', input: 'http://youtube.com/watch?v=qtN12vks7vs\n', expected: 'Valid' },
      { kind: 'cli', name: 'Extra query parameters are valid', input: 'https://www.youtube.com/watch?v=qtN12vks7vs&t=10s\n', expected: 'Valid' },
      { kind: 'cli', name: 'youtu.be short link is valid', input: 'https://youtu.be/qtN12vks7vs\n', expected: 'Valid' },
      { kind: 'cli', name: 'Playlist URL is invalid', input: 'https://www.youtube.com/playlist?list=PL123\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Other domains are invalid', input: 'https://www.google.com/watch?v=qtN12vks7vs\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Missing v is invalid', input: 'https://www.youtube.com/watch?x=qtN12vks7vs\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Empty video id is invalid', input: 'https://www.youtube.com/watch?v=\n', expected: 'Invalid' },
      { kind: 'cli', name: 'Plain text is invalid', input: 'not a url\n', expected: 'Invalid' },
    ],
  },
  {
    id: 'working',
    week: '7',
    title: 'Working 9 to 5',
    tagline: 'Nine to five, in 24-hour time.',
    difficulty: 'Standard',
    estimate: '16 min',
    entry: 'week7/working/working.py',
    overview: [
      'Write a program that prompts for a time range in 12-hour format and prints the same range in 24-hour format.',
      'Accept both `9 AM to 5 PM` and `9:00 AM to 5:00 PM`.',
    ],
    requirements: [
      'Write your program in working.py.',
      'Prompt with `Hours: `.',
      'Convert to `HH:MM to HH:MM` with leading zeros.',
      'Midnight is 00:00; noon is 12:00.',
    ],
    examples: [
      { input: '9:00 AM to 5:00 PM', output: '09:00 to 17:00' },
      { input: '12:00 AM to 12:00 PM', output: '00:00 to 12:00' },
      { input: '12:00 PM to 12:00 AM', output: '12:00 to 00:00' },
    ],
    hints: [
      'Normalise the input first: `.strip().upper()`.',
      'A single pattern can capture both `9` and `9:00` by making the minutes optional.',
      'Remember: 12 AM becomes 0, 12 PM stays 12.',
    ],
    starter: `import re

# Working 9 to 5
# TODO: convert a 12-hour range to 24-hour time.


def main():
    hours = input("Hours: ")
    print(convert(hours))


def convert(s):
    pass


if __name__ == "__main__":
    main()
`,
    checks: [
      { kind: 'cli', name: '9 to 5', input: '9:00 AM to 5:00 PM\n', expected: '09:00 to 17:00' },
      { kind: 'cli', name: 'No minutes', input: '9 AM to 5 PM\n', expected: '09:00 to 17:00' },
      { kind: 'cli', name: 'Midnight to noon', input: '12:00 AM to 12:00 PM\n', expected: '00:00 to 12:00' },
      { kind: 'cli', name: 'Noon to midnight', input: '12:00 PM to 12:00 AM\n', expected: '12:00 to 00:00' },
      { kind: 'cli', name: 'Late evening to after midnight', input: '11:59 PM to 12:01 AM\n', expected: '23:59 to 00:01' },
      { kind: 'cli', name: 'Morning to evening', input: '8:30 AM to 8:30 PM\n', expected: '08:30 to 20:30' },
      { kind: 'cli', name: 'After midnight start', input: '12:30 AM to 1:15 AM\n', expected: '00:30 to 01:15' },
    ],
  },

  // ------------------------------------------------------------ Week 8
  {
    id: 'seasons',
    week: '8',
    title: 'Seasons of Love',
    tagline: 'How do you measure a year in minutes?',
    difficulty: 'Warm-up',
    estimate: '12 min',
    entry: 'week8/seasons/seasons.py',
    overview: [
      'Write a program that prompts for two dates in `YYYY-MM-DD` form and prints how many minutes separate them.',
      'Use `datetime.date` to do the arithmetic. The studio expects the absolute difference and the word “minutes” with only the number.',
    ],
    requirements: [
      'Write your program in seasons.py.',
      'Prompt for `Date 1: ` and `Date 2: `.',
      'Print the absolute number of minutes between the dates, followed by `minutes` (or `minute` for exactly 1).',
      'Use the datetime module.',
    ],
    examples: [
      { input: '2020-01-01\n2020-01-02', output: '1440 minutes' },
      { input: '2020-01-01\n2020-01-01', output: '0 minutes' },
    ],
    hints: [
      '`date.fromisoformat(text)` parses `YYYY-MM-DD` cleanly.',
      'Subtracting two dates gives a `timedelta`; use `.days`.',
      'Minutes = `abs((second - first).days) * 24 * 60`.',
    ],
    starter: `from datetime import date

# Seasons of Love
# TODO: read two dates and print the minutes between them.


def main():
    first = input("Date 1: ")
    second = input("Date 2: ")
    pass


main()
`,
    checks: [
      { kind: 'cli', name: 'One day apart', input: '2020-01-01\n2020-01-02\n', expected: '1440 minutes' },
      { kind: 'cli', name: 'Same date', input: '2020-01-01\n2020-01-01\n', expected: '0 minutes' },
      { kind: 'cli', name: 'Handles a leap year', input: '2020-02-28\n2020-03-01\n', expected: '2880 minutes' },
      { kind: 'cli', name: 'Non-leap year', input: '2021-02-28\n2021-03-01\n', expected: '1440 minutes' },
      { kind: 'cli', name: 'Reversed dates are absolute', input: '2020-01-02\n2020-01-01\n', expected: '1440 minutes' },
    ],
  },
  {
    id: 'jar',
    week: '8',
    title: 'Cookie Jar',
    tagline: 'Build a class that protects its own cookies.',
    difficulty: 'More comfortable',
    estimate: '18 min',
    entry: 'week8/jar/jar.py',
    overview: [
      'Implement a `Jar` class with a default capacity of 12 cookies. It tracks how many cookies are inside and prevents impossible states.',
      'The object should resist overfilling and underflowing, expose `capacity` and `size` properties, and stringify to one cookie emoji per cookie.',
    ],
    requirements: [
      'Implement `Jar` in jar.py.',
      '`Jar(capacity=12)` raises ValueError for negative capacity.',
      '`deposit(n)` adds cookies or raises ValueError if it would exceed capacity.',
      '`withdraw(n)` removes cookies or raises ValueError if n is invalid or more than size.',
      '`size` and `capacity` are properties; `str(jar)` returns 🍪 for each cookie.',
    ],
    examples: [
      { input: 'Jar().capacity', output: '12' },
      { input: 'Jar().deposit(3); str(jar)', output: '🍪🍪🍪' },
      { input: 'Jar().withdraw(1)', output: 'ValueError' },
    ],
    hints: [
      'Store cookies in `self._size` and capacity in `self._capacity`.',
      'Validate in a `@capacity.setter` so every assignment is checked.',
      '`"🍪" * self._size` makes the string representation.',
    ],
    starter: COOKIE_STARTER,
    reference: {
      title: 'Jar rules',
      headers: ['Operation', 'Expected behaviour'],
      rows: [
        ['Jar(capacity)', 'default 12; negative capacity raises ValueError'],
        ['capacity', 'read-only property returning the capacity'],
        ['size', 'read-only property returning the number of cookies'],
        ['deposit(n)', 'add n; raise ValueError if n < 0 or size + n > capacity'],
        ['withdraw(n)', 'remove n; raise ValueError if n < 0 or n > size'],
        ['str(jar)', 'one cookie emoji per cookie'],
      ],
    },
    checks: [
      {
        kind: 'functions',
        name: 'Jar starts empty with the right capacity',
        cases: [
          { fn: 'Jar', args: [], attr: 'capacity', expected: 12 },
          { fn: 'Jar', args: [], attr: 'size', expected: 0 },
          { fn: 'Jar', args: [10], attr: 'capacity', expected: 10 },
          { fn: 'Jar', args: [0], attr: 'capacity', expected: 0 },
        ],
      },
      {
        kind: 'functions',
        name: 'deposit and withdraw update size',
        cases: [
          { fn: 'Jar', args: [], method: 'deposit', methodArgs: [5], attr: 'size', expected: 5 },
          {
            fn: 'Jar',
            args: [],
            calls: [
              { method: 'deposit', args: [5] },
              { method: 'withdraw', args: [2] },
            ],
            attr: 'size',
            expected: 3,
          },
        ],
      },
      {
        kind: 'functions',
        name: 'str(jar) draws one cookie per cookie',
        cases: [
          { fn: 'Jar', args: [], method: '__str__', methodArgs: [], expected: '' },
          {
            fn: 'Jar',
            args: [],
            calls: [
              { method: 'deposit', args: [3] },
              { method: '__str__', args: [] },
            ],
            expected: '🍪🍪🍪',
          },
        ],
      },
      {
        kind: 'functions',
        name: 'Jar rejects invalid operations',
        cases: [
          { fn: 'Jar', args: [-1], throws: 'ValueError' },
          { fn: 'Jar', args: [], method: 'deposit', methodArgs: [13], throws: 'ValueError' },
          { fn: 'Jar', args: [], method: 'withdraw', methodArgs: [1], throws: 'ValueError' },
          {
            fn: 'Jar',
            args: [12],
            calls: [
              { method: 'deposit', args: [10] },
              { method: 'deposit', args: [3] },
            ],
            throws: 'ValueError',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------ Week 9
  {
    id: 'final-project',
    week: '9',
    title: 'Final Project',
    tagline: 'Build something that is yours.',
    difficulty: 'Capstone',
    estimate: 'Open-ended',
    entry: 'week9/project/project.py',
    capstone: true,
    overview: [
      'The Final Project is your opportunity to design and build an original Python program from start to finish. Pick a small problem you actually care about and solve it well.',
      'You can build a command-line tool, a text game, a file organiser, a study tracker, a quiz app, a data report, or anything else that uses what you learned in CS50P.',
    ],
    requirements: [
      'Implement your project in week9/project/project.py.',
      'Plan the inputs, outputs, and main functions or classes before coding.',
      'Handle invalid input and edge cases gracefully.',
      'Test your project with realistic data.',
      'Write a short README or docstring explaining how to run it.',
      'Mark the project complete when you are happy with it.',
    ],
    examples: [
      {
        input: 'Choose a project',
        output: 'A finished program with clear purpose, tests, and documentation.',
      },
    ],
    hints: [
      'Keep the scope small enough to finish in a day or two.',
      'Start with a working core, then add polish.',
      'Use functions for separate responsibilities and classes when state belongs together.',
      'The official CS50P final project requires a short video demo and submission via submit50; see the official page linked in Learn.',
    ],
    starter: `"""
CS50P Studio — Final Project

Describe your project here. What does it do? How do you run it?
"""


def main():
    # TODO: build something you care about.
    pass


if __name__ == "__main__":
    main()
`,
    checks: [],
  },
];
