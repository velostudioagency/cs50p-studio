import { REST_PROBLEMS } from './problems-rest';

export interface CliCheck {
  kind: 'cli';
  name: string;
  input: string;
  expected: string;
  mode?: 'exact' | 'contains' | 'regex';
}

export type FunctionArg = string | number | boolean;

export interface FunctionCase {
  fn: string;
  args: FunctionArg[];
  expected?: string | number | boolean;
  method?: string;
  methodArgs?: FunctionArg[];
  calls?: Array<{ method: string; args: FunctionArg[] }>;
  attr?: string;
  throws?: string;
}

export interface FunctionCheck {
  kind: 'functions';
  name: string;
  cases: FunctionCase[];
}

export type ProblemCheck = CliCheck | FunctionCheck;

export interface ProblemExample {
  input: string;
  output: string;
}

export interface ProblemReference {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface Problem {
  id: string;
  week: string;
  title: string;
  tagline: string;
  difficulty: string;
  estimate: string;
  entry: string;
  overview: string[];
  requirements: string[];
  examples: ProblemExample[];
  hints: string[];
  starter: string;
  reference?: ProblemReference;
  checks: ProblemCheck[];
  capstone?: boolean;
}

const FACES_STARTER = `def convert(text):
    # TODO: turn :) into 🙂 and :( into 🙁
    return text


def main():
    text = input("How are you feeling? ")
    print(convert(text))


main()
`;

const TIP_STARTER = `def main():
    dollars = dollars_to_float(input("How much was the meal? "))
    percent = percent_to_float(input("What percentage would you like to tip? "))
    tip = dollars * percent
    print(f"Leave \${tip:.2f}")


def dollars_to_float(d):
    # TODO: remove the leading $ and return the amount as a float
    pass


def percent_to_float(p):
    # TODO: remove the trailing % and return the percentage as a float
    pass


main()
`;

const CAMEL_STARTER = `# camelCase -> snake_case
# TODO: prompt for a camelCase variable name and print its snake_case form.
`;

const COKE_STARTER = `# Coke Machine
# Price: 50 cents. Accepted coins: 25, 10, 5.
# TODO: loop until the amount due is paid.
`;

const TWTTR_STARTER = `# Just setting up my twttr
# TODO: prompt for text and print it without vowels (A, E, I, O, U).
`;

const PLATES_STARTER = `def main():
    plate = input("Plate: ")
    if is_valid(plate):
        print("Valid")
    else:
        print("Invalid")


def is_valid(s):
    # TODO: check all Massachusetts vanity plate rules
    pass


main()
`;

const NUTRITION_STARTER = `# Nutrition Facts
# TODO: use a dict of fruits to calories and print the result.
`;

const FUEL_STARTER = `# Fuel Gauge
# TODO: prompt for X/Y, validate it, and print the percentage, E, or F.
`;

const TAQUERIA_MENU_SOURCE = `menu = {
    "Baja Taco": 4.25,
    "Burrito": 7.50,
    "Bowl": 8.50,
    "Nachos": 11.00,
    "Quesadilla": 8.50,
    "Super Burrito": 8.50,
    "Super Quesadilla": 9.50,
    "Taco": 3.00,
    "Tortilla Salad": 8.00,
}
`;

const TAQUERIA_STARTER = `${TAQUERIA_MENU_SOURCE}
# TODO: prompt for items until EOF and print the running total.
`;

const GROCERY_STARTER = `# Grocery List
# TODO: read items until EOF, count them case-insensitively, and print a sorted uppercase list.
`;

const OUTDATED_STARTER = `# Outdated
# TODO: prompt for a date in M/D/YYYY or Month D, YYYY form and print YYYY-MM-DD.
`;

const NUTRITION_ROWS: string[][] = [
  ['Apple', '130'],
  ['Avocado', '50'],
  ['Banana', '110'],
  ['Cantaloupe', '50'],
  ['Grapefruit', '60'],
  ['Grapes', '90'],
  ['Honeydew Melon', '50'],
  ['Kiwifruit', '90'],
  ['Lemon', '15'],
  ['Lime', '20'],
  ['Nectarine', '60'],
  ['Orange', '80'],
  ['Peach', '60'],
  ['Pear', '100'],
  ['Pineapple', '50'],
  ['Plums', '70'],
  ['Strawberries', '50'],
  ['Sweet Cherries', '100'],
  ['Tangerine', '50'],
  ['Watermelon', '80'],
];

const TAQUERIA_ROWS: string[][] = [
  ['Baja Taco', '$4.25'],
  ['Burrito', '$7.50'],
  ['Bowl', '$8.50'],
  ['Nachos', '$11.00'],
  ['Quesadilla', '$8.50'],
  ['Super Burrito', '$8.50'],
  ['Super Quesadilla', '$9.50'],
  ['Taco', '$3.00'],
  ['Tortilla Salad', '$8.00'],
];

const MONTH_ROWS: string[][] = [
  ['1', 'January'],
  ['2', 'February'],
  ['3', 'March'],
  ['4', 'April'],
  ['5', 'May'],
  ['6', 'June'],
  ['7', 'July'],
  ['8', 'August'],
  ['9', 'September'],
  ['10', 'October'],
  ['11', 'November'],
  ['12', 'December'],
];

const CORE_PROBLEMS: Problem[] = [
  {
    id: 'indoor',
    week: '0',
    title: 'Indoor Voice',
    tagline: 'What you yell, we soften.',
    difficulty: 'Warm-up',
    estimate: '8 min',
    entry: 'week0/indoor/indoor.py',
    overview: [
      'WRITING IN ALL CAPS IS LIKE YELLING. In this problem, you will soften the user’s message by writing it entirely in lowercase.',
      'Punctuation, numbers, and whitespace should come out exactly as they went in — only uppercase letters change.',
    ],
    requirements: [
      'Write your program in indoor.py.',
      'Prompt the user for a string with input().',
      'Print that same string with every letter converted to lowercase.',
      'Leave punctuation and spacing untouched.',
    ],
    examples: [
      { input: 'HELLO', output: 'hello' },
      { input: 'THIS IS CS50', output: 'this is cs50' },
      { input: '50', output: '50' },
    ],
    hints: [
      'input() returns a str.',
      'Every string has a .lower() method that returns a lowercase copy.',
      'Print the returned value; .lower() does not change the original string in place.',
    ],
    starter: `# Indoor Voice
# TODO: prompt the user and print their text in lowercase.
`,
    checks: [
      {
        kind: 'cli',
        name: 'HELLO becomes hello',
        input: 'HELLO\n',
        expected: 'hello',
      },
      {
        kind: 'cli',
        name: 'THIS IS CS50 becomes this is cs50',
        input: 'THIS IS CS50\n',
        expected: 'this is cs50',
      },
      {
        kind: 'cli',
        name: 'Numbers pass through unchanged',
        input: '50\n',
        expected: '50',
      },
      {
        kind: 'cli',
        name: 'Punctuation and mixed case are handled',
        input: 'Hello, WORLD! 123\n',
        expected: 'hello, world! 123',
      },
      {
        kind: 'cli',
        name: 'Leading and trailing spaces are preserved',
        input: '  MiXeD Case  \n',
        expected: '  mixed case  ',
      },
    ],
  },
  {
    id: 'playback',
    week: '0',
    title: 'Playback Speed',
    tagline: 'Slow down a fast talker, one space at a time.',
    difficulty: 'Warm-up',
    estimate: '8 min',
    entry: 'week0/playback/playback.py',
    overview: [
      'Some people have a habit of speaking very quickly. You can’t change how they talk, but you can change how their words are printed.',
      'In this problem, you will pause the text by replacing every space with three periods.',
    ],
    requirements: [
      'Write your program in playback.py.',
      'Prompt the user for a string with input().',
      'Replace each space character with "..." (three periods).',
      'Print the result. Leave all other characters alone.',
    ],
    examples: [
      { input: 'This is CS50', output: 'This...is...CS50' },
      {
        input: 'This is our week on functions',
        output: 'This...is...our...week...on...functions',
      },
      {
        input: "Let's implement a function called hello",
        output: "Let's...implement...a...function...called...hello",
      },
    ],
    hints: [
      'input() returns a str.',
      'The .replace(old, new) method returns a copy with every occurrence replaced.',
      'Use " " (one space) as the old value and "..." as the new value.',
    ],
    starter: `# Playback Speed
# TODO: prompt the user and replace each space with "...".
`,
    checks: [
      {
        kind: 'cli',
        name: 'This is CS50',
        input: 'This is CS50\n',
        expected: 'This...is...CS50',
      },
      {
        kind: 'cli',
        name: 'A longer sentence',
        input: 'This is our week on functions\n',
        expected: 'This...is...our...week...on...functions',
      },
      {
        kind: 'cli',
        name: 'Apostrophes stay untouched',
        input: "Let's implement a function called hello\n",
        expected: "Let's...implement...a...function...called...hello",
      },
      {
        kind: 'cli',
        name: 'Text without spaces is unchanged',
        input: 'hello\n',
        expected: 'hello',
      },
      {
        kind: 'cli',
        name: 'Every space is replaced',
        input: 'a  b\n',
        expected: 'a......b',
      },
    ],
  },
  {
    id: 'faces',
    week: '0',
    title: 'Making Faces',
    tagline: 'Give old-school emoticons a modern upgrade.',
    difficulty: 'Functions',
    estimate: '12 min',
    entry: 'week0/faces/faces.py',
    overview: [
      'Before there were emoji, there were emoticons: text like :) was a happy face and :( was a sad face. Nowadays, programs tend to convert emoticons to emoji automatically.',
      'In this problem, you will write a reusable conversion function and a main program that uses it.',
    ],
    requirements: [
      'In faces.py, implement a function called convert that accepts a str as input.',
      'Return that same input with every :) converted to 🙂 and every :( converted to 🙁.',
      'All other text must be returned unchanged.',
      'Implement main, which prompts the user for input, calls convert on it, and prints the result.',
      'Call main at the bottom of the file.',
    ],
    examples: [
      { input: 'Hello :)', output: 'Hello 🙂' },
      { input: 'Goodbye :(', output: 'Goodbye 🙁' },
      { input: 'Hello :) Goodbye :(', output: 'Hello 🙂 Goodbye 🙁' },
    ],
    hints: [
      'An emoji is just a character, so you can place 🙂 and 🙁 directly inside strings.',
      'Chain two .replace() calls: first replace ":)" with "🙂", then replace ":(" with "🙁".',
      'Return the converted string from convert; do not print inside convert.',
      'main should call print(convert(text)).',
    ],
    starter: FACES_STARTER,
    checks: [
      {
        kind: 'functions',
        name: 'convert() converts both emoticons',
        cases: [
          { fn: 'convert', args: ['Hello :)'], expected: 'Hello 🙂' },
          { fn: 'convert', args: ['Goodbye :('], expected: 'Goodbye 🙁' },
          { fn: 'convert', args: ['Hello :) Goodbye :('], expected: 'Hello 🙂 Goodbye 🙁' },
          { fn: 'convert', args: ['No faces here'], expected: 'No faces here' },
          { fn: 'convert', args: [':):('], expected: '🙂🙁' },
        ],
      },
      {
        kind: 'cli',
        name: 'Program converts a happy face',
        input: 'Hello :)\n',
        expected: 'Hello 🙂',
      },
      {
        kind: 'cli',
        name: 'Program converts a sad face',
        input: 'Goodbye :(\n',
        expected: 'Goodbye 🙁',
      },
      {
        kind: 'cli',
        name: 'Program converts both faces in one line',
        input: 'Hello :) Goodbye :(\n',
        expected: 'Hello 🙂 Goodbye 🙁',
      },
      {
        kind: 'cli',
        name: 'Program leaves other text alone',
        input: 'No faces here\n',
        expected: 'No faces here',
      },
    ],
  },
  {
    id: 'einstein',
    week: '0',
    title: 'Einstein',
    tagline: 'Turn mass into energy with one famous equation.',
    difficulty: 'Numbers',
    estimate: '10 min',
    entry: 'week0/einstein/einstein.py',
    overview: [
      'Even if you have not studied physics, you may have seen Einstein’s famous equation: E = m c². Energy (E, in Joules) equals mass (m, in kilograms) times the speed of light squared.',
      'The speed of light is approximately c = 300000000 meters per second. Your job is to convert a mass into its equivalent energy.',
    ],
    requirements: [
      'Write your program in einstein.py.',
      'Prompt the user for a mass as an integer, in kilograms.',
      'Compute the equivalent energy in Joules using c = 300000000.',
      'Print the result as an integer. Assume the user enters an integer.',
    ],
    examples: [
      { input: '1', output: '90000000000000000' },
      { input: '14', output: '1260000000000000000' },
      { input: '50', output: '4500000000000000000' },
    ],
    hints: [
      'input() returns a str, so convert it with int().',
      'In Python, ** is the exponentiation operator: c ** 2.',
      'Alternatively, multiply c * c. Python integers do not overflow at these sizes.',
      'Print the final number directly; it should not contain commas.',
    ],
    starter: `# Einstein
# TODO: read mass as an integer, compute E = m * c^2, and print the energy.
`,
    checks: [
      {
        kind: 'cli',
        name: 'Mass of 1 kg',
        input: '1\n',
        expected: '90000000000000000',
      },
      {
        kind: 'cli',
        name: 'Mass of 14 kg',
        input: '14\n',
        expected: '1260000000000000000',
      },
      {
        kind: 'cli',
        name: 'Mass of 50 kg',
        input: '50\n',
        expected: '4500000000000000000',
      },
      {
        kind: 'cli',
        name: 'Mass of 0 kg',
        input: '0\n',
        expected: '0',
      },
    ],
  },
  {
    id: 'tip',
    week: '0',
    title: 'Tip Calculator',
    tagline: 'Finish the helpers that power a restaurant tip calculator.',
    difficulty: 'Capstone',
    estimate: '15 min',
    entry: 'week0/tip/tip.py',
    overview: [
      'In the United States, it is customary to leave a tip for your server after dining in a restaurant, typically 15% or more of the meal’s cost.',
      'Most of a tip calculator is already written for you. Your job is to implement two helper functions that turn formatted text into numbers.',
    ],
    requirements: [
      'Implement dollars_to_float(d): accept a str formatted as $##.##, remove the leading $, and return the amount as a float. For example, $50.00 becomes 50.0.',
      'Implement percent_to_float(p): accept a str formatted as ##%, remove the trailing %, and return the percentage as a decimal float. For example, 15% becomes 0.15.',
      'Keep the provided main function and its flow intact. Assume the user enters values in the expected formats.',
    ],
    examples: [
      { input: '$50.00\n15%', output: 'Leave $7.50' },
      { input: '$100.00\n18%', output: 'Leave $18.00' },
      { input: '$15.00\n25%', output: 'Leave $3.75' },
    ],
    hints: [
      'Strings have methods that remove characters from their edges. Try .removeprefix("$") and .removesuffix("%"), or slice with [1:] and [:-1].',
      'Convert the cleaned text with float().',
      'dollars_to_float("$50.00") must return the number 50.0, not the text "50.00".',
      'percent_to_float("15%") must return 0.15, so divide the parsed number by 100.',
      'main multiplies dollars by percent itself, so do not multiply again inside dollars_to_float.',
    ],
    starter: TIP_STARTER,
    checks: [
      {
        kind: 'functions',
        name: 'Helper functions return the right values',
        cases: [
          { fn: 'dollars_to_float', args: ['$50.00'], expected: 50.0 },
          { fn: 'dollars_to_float', args: ['$0.99'], expected: 0.99 },
          { fn: 'percent_to_float', args: ['15%'], expected: 0.15 },
          { fn: 'percent_to_float', args: ['7%'], expected: 0.07 },
        ],
      },
      {
        kind: 'cli',
        name: '$50.00 with a 15% tip',
        input: '$50.00\n15%\n',
        expected: 'Leave $7.50',
      },
      {
        kind: 'cli',
        name: '$100.00 with an 18% tip',
        input: '$100.00\n18%\n',
        expected: 'Leave $18.00',
      },
      {
        kind: 'cli',
        name: '$15.00 with a 25% tip',
        input: '$15.00\n25%\n',
        expected: 'Leave $3.75',
      },
      {
        kind: 'cli',
        name: '$25.50 with a 20% tip',
        input: '$25.50\n20%\n',
        expected: 'Leave $5.10',
      },
    ],
  },
  {
    id: 'camel',
    week: '2',
    title: 'camelCase',
    tagline: 'Translate camelCase variable names into Python’s preferred snake_case.',
    difficulty: 'Strings',
    estimate: '12 min',
    entry: 'week2/camel/camel.py',
    overview: [
      'In some languages, variables use camel case: the first word is lowercase and each later word starts with a capital letter, as in preferredFirstName. Python’s style guide prefers snake case instead: preferred_first_name.',
      'In this problem, you will walk through a camelCase name one character at a time and build its snake_case equivalent.',
    ],
    requirements: [
      'Write your program in camel.py.',
      'Prompt the user for the name of a variable in camel case.',
      'Print the corresponding name in snake case.',
      'Assume the user’s input will indeed be in camel case, with no leading uppercase letter.',
    ],
    examples: [
      { input: 'name', output: 'name' },
      { input: 'firstName', output: 'first_name' },
      { input: 'preferredFirstName', output: 'preferred_first_name' },
    ],
    hints: [
      'A string is iterable: for c in name: visits each character in order.',
      'If c.isupper() is true, add "_" followed by c.lower() to the output.',
      'Otherwise, add c unchanged.',
      'Print the completed string once, after the loop.',
    ],
    starter: CAMEL_STARTER,
    checks: [
      { kind: 'cli', name: 'name stays name', input: 'name\n', expected: 'name' },
      { kind: 'cli', name: 'firstName becomes first_name', input: 'firstName\n', expected: 'first_name' },
      {
        kind: 'cli',
        name: 'preferredFirstName becomes preferred_first_name',
        input: 'preferredFirstName\n',
        expected: 'preferred_first_name',
      },
      { kind: 'cli', name: 'camelCase becomes camel_case', input: 'camelCase\n', expected: 'camel_case' },
      {
        kind: 'cli',
        name: 'Several capital letters in a row',
        input: 'thisIsALongVariableName\n',
        expected: 'this_is_a_long_variable_name',
      },
      { kind: 'cli', name: 'A single lowercase letter', input: 'a\n', expected: 'a' },
    ],
  },
  {
    id: 'coke',
    week: '2',
    title: 'Coke Machine',
    tagline: 'Build a tiny vending machine that counts coins until a bottle is paid for.',
    difficulty: 'while loops',
    estimate: '15 min',
    entry: 'week2/coke/coke.py',
    overview: [
      'Suppose a machine sells bottles of Coca-Cola for 50 cents and only accepts coins in these denominations: 25 cents, 10 cents, and 5 cents.',
      'Your program prompts the user to insert a coin one at a time, tells them how much is still due, and finally reports how much change they are owed.',
    ],
    requirements: [
      'Write your program in coke.py.',
      'Prompt the user to insert a coin, one at a time, using input.',
      'Only 25, 10, and 5 count toward the amount due. Ignore any other integer.',
      'After each coin, print Amount Due: X, where X is the cents still owed. Even an ignored coin should be followed by the amount due.',
      'Once at least 50 cents has been inserted, print Change Owed: X and stop.',
      'Assume the user enters only integers. Match the wording and spacing of the outputs exactly.',
    ],
    examples: [
      { input: '25', output: 'Amount Due: 25' },
      { input: '10', output: 'Amount Due: 40' },
      { input: '5', output: 'Amount Due: 45' },
      { input: '30', output: 'Amount Due: 50' },
      { input: '25, 25', output: 'Amount Due: 25\nChange Owed: 0' },
      { input: '25, 10, 25', output: 'Amount Due: 25\nAmount Due: 35\nChange Owed: 10' },
    ],
    hints: [
      'Start with amount_due = 50 and keep looping while amount_due > 0.',
      'Use int(input("Insert Coin: ")) to read each coin.',
      'If coin is 25, 10, or 5, subtract it from amount_due. Otherwise leave amount_due unchanged.',
      'After handling the coin, print f"Amount Due: {amount_due}" if money is still owed; otherwise print f"Change Owed: {-amount_due}".',
    ],
    starter: COKE_STARTER,
    checks: [
      {
        kind: 'cli',
        name: 'Two quarters pay exact change',
        input: '25\n25\n',
        expected: 'Amount Due: 25\nChange Owed: 0',
      },
      {
        kind: 'cli',
        name: '25 + 10 + 25 owes 10 cents in change',
        input: '25\n10\n25\n',
        expected: 'Amount Due: 25\nAmount Due: 15\nChange Owed: 10',
      },
      {
        kind: 'cli',
        name: 'Five dimes pay exactly',
        input: '10\n10\n10\n10\n10\n',
        expected:
          'Amount Due: 40\nAmount Due: 30\nAmount Due: 20\nAmount Due: 10\nChange Owed: 0',
      },
      {
        kind: 'cli',
        name: 'A 30-cent coin is ignored',
        input: '30\n25\n25\n',
        expected: 'Amount Due: 50\nAmount Due: 25\nChange Owed: 0',
      },
      {
        kind: 'cli',
        name: 'Ten nickels pay exactly',
        input: '5\n5\n5\n5\n5\n5\n5\n5\n5\n5\n',
        expected:
          'Amount Due: 45\nAmount Due: 40\nAmount Due: 35\nAmount Due: 30\nAmount Due: 25\nAmount Due: 20\nAmount Due: 15\nAmount Due: 10\nAmount Due: 5\nChange Owed: 0',
      },
    ],
  },
  {
    id: 'twttr',
    week: '2',
    title: 'Just setting up my twttr',
    tagline: 'Shorten any message by omitting its vowels.',
    difficulty: 'Loops',
    estimate: '10 min',
    entry: 'week2/twttr/twttr.py',
    overview: [
      'When texting or tweeting, people often drop vowels to save space — much like Twitter was originally called twttr.',
      'In this problem, you will read a line of text and print a shortened version with every A, E, I, O, and U removed, uppercase or lowercase.',
    ],
    requirements: [
      'Write your program in twttr.py.',
      'Prompt the user for a str of text.',
      'Print that same text with all vowels (A, E, I, O, and U) omitted.',
      'Remove vowels whether they appear in uppercase or lowercase. Leave every other character unchanged.',
    ],
    examples: [
      { input: 'Twitter', output: 'Twttr' },
      { input: "What's your name?", output: "Wht's yr nm?" },
      { input: 'CS50', output: 'CS50' },
      { input: 'Python is fun', output: 'Pythn s fn' },
    ],
    hints: [
      'Define a string of vowels: "aeiouAEIOU".',
      'Loop over each character c in the input string.',
      'If c is not in the vowels string, add c to a result string.',
      'Print the result once, after the loop.',
    ],
    starter: TWTTR_STARTER,
    checks: [
      { kind: 'cli', name: 'Twitter becomes Twttr', input: 'Twitter\n', expected: 'Twttr' },
      {
        kind: 'cli',
        name: 'A full question loses its vowels',
        input: "What's your name?\n",
        expected: "Wht's yr nm?",
      },
      { kind: 'cli', name: 'CS50 has no vowels to remove', input: 'CS50\n', expected: 'CS50' },
      {
        kind: 'cli',
        name: 'Uppercase and lowercase vowels are removed',
        input: 'AEIOUaeiou\n',
        expected: '',
      },
      { kind: 'cli', name: 'Lowercase words are shortened', input: 'Python is fun\n', expected: 'Pythn s fn' },
      { kind: 'cli', name: 'rhythm is unchanged', input: 'rhythm\n', expected: 'rhythm' },
    ],
  },
  {
    id: 'plates',
    week: '2',
    title: 'Vanity Plates',
    tagline: 'Validate Massachusetts vanity license plates with a careful set of rules.',
    difficulty: 'Validation',
    estimate: '20 min',
    entry: 'week2/plates/plates.py',
    overview: [
      'Massachusetts lets drivers request vanity license plates with their own choice of letters and numbers. The state has several rules, and your job is to enforce all of them.',
      'You will implement is_valid(s), which returns True when a plate meets every requirement and False otherwise, and a main program that prints Valid or Invalid.',
    ],
    requirements: [
      'Start with at least two letters: the first two characters must both be alphabetic.',
      'Use between 2 and 6 characters total, inclusive.',
      'Allow only letters and numbers — no periods, spaces, or punctuation.',
      'Numbers may only appear at the end. A letter may not follow a number.',
      'The first number used cannot be 0.',
      'Structure your program with a main() function and an is_valid(s) function, as shown in the starter. Assume that letters in the input are uppercase.',
    ],
    examples: [
      { input: 'CS50', output: 'Valid' },
      { input: 'CS05', output: 'Invalid' },
      { input: 'CS50P', output: 'Invalid' },
      { input: 'PI3.14', output: 'Invalid' },
      { input: 'H', output: 'Invalid' },
      { input: 'OUTATIME', output: 'Invalid' },
      { input: 'AAA222', output: 'Valid' },
    ],
    hints: [
      'Check the easy rules first: 2 <= len(s) <= 6, s.isalnum(), and s[:2].isalpha().',
      'Find where the digits begin. A loop can locate the first digit; everything from that index onward must be a digit.',
      'If there are digits, the first one cannot be "0".',
      'Return True only when every check passes; return False as soon as one fails.',
      'Your is_valid function may call additional helper functions if that keeps the logic readable.',
    ],
    starter: PLATES_STARTER,
    checks: [
      {
        kind: 'functions',
        name: 'is_valid() enforces all plate rules',
        cases: [
          { fn: 'is_valid', args: ['CS50'], expected: true },
          { fn: 'is_valid', args: ['CS05'], expected: false },
          { fn: 'is_valid', args: ['CS50P'], expected: false },
          { fn: 'is_valid', args: ['PI3.14'], expected: false },
          { fn: 'is_valid', args: ['H'], expected: false },
          { fn: 'is_valid', args: ['OUTATIME'], expected: false },
          { fn: 'is_valid', args: ['AAA222'], expected: true },
          { fn: 'is_valid', args: ['ECTO88'], expected: true },
          { fn: 'is_valid', args: ['NRVOUS'], expected: true },
          { fn: 'is_valid', args: ['A2'], expected: false },
          { fn: 'is_valid', args: ['AA2A'], expected: false },
          { fn: 'is_valid', args: ['AA00'], expected: false },
          { fn: 'is_valid', args: ['ABCDEF'], expected: true },
          { fn: 'is_valid', args: ['ABCDE1'], expected: true },
          { fn: 'is_valid', args: ['AA'], expected: true },
          { fn: 'is_valid', args: ['123ABC'], expected: false },
          { fn: 'is_valid', args: ['AA 2'], expected: false },
        ],
      },
      { kind: 'cli', name: 'CS50 prints Valid', input: 'CS50\n', expected: 'Valid' },
      { kind: 'cli', name: 'CS05 prints Invalid', input: 'CS05\n', expected: 'Invalid' },
      { kind: 'cli', name: 'CS50P prints Invalid', input: 'CS50P\n', expected: 'Invalid' },
      { kind: 'cli', name: 'PI3.14 prints Invalid', input: 'PI3.14\n', expected: 'Invalid' },
      { kind: 'cli', name: 'H prints Invalid', input: 'H\n', expected: 'Invalid' },
      { kind: 'cli', name: 'OUTATIME prints Invalid', input: 'OUTATIME\n', expected: 'Invalid' },
      { kind: 'cli', name: 'AAA222 prints Valid', input: 'AAA222\n', expected: 'Valid' },
    ],
  },
  {
    id: 'nutrition',
    week: '2',
    title: 'Nutrition Facts',
    tagline: 'Use a dictionary to look up calories for twenty raw fruits.',
    difficulty: 'Dictionaries',
    estimate: '15 min',
    entry: 'week2/nutrition/nutrition.py',
    overview: [
      'The U.S. Food & Drug Administration publishes nutrition information for the 20 most frequently consumed raw fruits. In this problem, you will turn that reference into a dictionary and answer calorie questions quickly.',
      'The user enters a fruit name, case-insensitively. If it matches one of the poster’s fruits, print its calories per portion. If it does not, print nothing.',
    ],
    requirements: [
      'Write your program in nutrition.py.',
      'Prompt the user to input a fruit, matching the name case-insensitively.',
      'If the fruit is in the FDA list below, print Calories: N, where N is the number of calories in one portion.',
      'Ignore any input that is not one of the listed fruits — print nothing in that case.',
      'Capitalization of the user’s input should not matter. Otherwise, assume users type the fruit names exactly as shown (for example, strawberries, not strawberry).',
    ],
    examples: [
      { input: 'Apple', output: 'Calories: 130' },
      { input: 'Avocado', output: 'Calories: 50' },
      { input: 'Sweet Cherries', output: 'Calories: 100' },
      { input: 'Tomato', output: '(no output)' },
    ],
    hints: [
      'A dict maps each fruit name (lowercase) to its calorie count.',
      'Normalize the input with .lower() and compare it against lowercase keys.',
      'Use if fruit in calories: to avoid a KeyError, or use calories.get(fruit).',
      'Print nothing at all when the lookup fails.',
    ],
    starter: NUTRITION_STARTER,
    reference: {
      title: 'FDA reference — calories per portion',
      headers: ['Fruit', 'Calories'],
      rows: NUTRITION_ROWS,
      note: 'From the FDA’s poster for the 20 most frequently consumed raw fruits.',
    },
    checks: [
      { kind: 'cli', name: 'Apple has 130 calories', input: 'Apple\n', expected: 'Calories: 130' },
      { kind: 'cli', name: 'Avocado has 50 calories', input: 'Avocado\n', expected: 'Calories: 50' },
      {
        kind: 'cli',
        name: 'Sweet Cherries have 100 calories',
        input: 'Sweet Cherries\n',
        expected: 'Calories: 100',
      },
      { kind: 'cli', name: 'Tomato is not on the list', input: 'Tomato\n', expected: '' },
      { kind: 'cli', name: 'Lowercase banana is accepted', input: 'banana\n', expected: 'Calories: 110' },
      {
        kind: 'cli',
        name: 'HONEYDEW MELON is matched case-insensitively',
        input: 'HONEYDEW MELON\n',
        expected: 'Calories: 50',
      },
      { kind: 'cli', name: 'Strawberries have 50 calories', input: 'Strawberries\n', expected: 'Calories: 50' },
      { kind: 'cli', name: 'Kiwifruit has 90 calories', input: 'Kiwifruit\n', expected: 'Calories: 90' },
      { kind: 'cli', name: 'Singular plum is not a listed fruit', input: 'plum\n', expected: '' },
    ],
  },
  {
    id: 'fuel',
    week: '3',
    title: 'Fuel Gauge',
    tagline: 'Validate a fraction, survive bad input, and report the tank level.',
    difficulty: 'Exceptions',
    estimate: '20 min',
    entry: 'week3/fuel/fuel.py',
    overview: [
      'Fuel gauges sometimes show how full a tank is as a fraction, such as 1/4 for 25% or 3/4 for 75%. In this problem, you will turn a fraction into a percentage.',
      'Real users type invalid fractions all the time — words, zero denominators, or amounts greater than a full tank. Your program should catch those problems and prompt again instead of crashing.',
    ],
    requirements: [
      'Write your program in fuel.py.',
      'Prompt the user for a fraction formatted as X/Y, where X is a non-negative integer and Y is a positive integer.',
      'Output the percentage full, rounded to the nearest integer, followed by %.',
      'If 1% or less remains, output E instead. If 99% or more remains, output F instead.',
      'If X or Y is not an integer, X is negative, X is greater than Y, or Y is 0 or negative, prompt the user again.',
      'Catch ValueError and ZeroDivisionError as needed. The denominator does not have to be 4.',
    ],
    examples: [
      { input: '3/4', output: '75%' },
      { input: '1/4', output: '25%' },
      { input: '4/4', output: 'F' },
      { input: '0/4', output: 'E' },
      { input: '2/3', output: '67%' },
    ],
    hints: [
      'Split the input on "/" and convert both parts with int() inside a try block.',
      'A ValueError covers non-integers and wrong numbers of parts; catch it and keep looping.',
      'After parsing, validate the range yourself: x must be at least 0, y must be greater than 0, and x must be at most y.',
      'Compute percent = round(x / y * 100). Then map values <= 1 to "E", values >= 99 to "F", and everything else to f"{percent}%".',
    ],
    starter: FUEL_STARTER,
    checks: [
      { kind: 'cli', name: '3/4 prints 75%', input: '3/4\n', expected: '75%' },
      { kind: 'cli', name: '1/4 prints 25%', input: '1/4\n', expected: '25%' },
      { kind: 'cli', name: '4/4 prints F', input: '4/4\n', expected: 'F' },
      { kind: 'cli', name: '0/4 prints E', input: '0/4\n', expected: 'E' },
      { kind: 'cli', name: '2/3 rounds to 67%', input: '2/3\n', expected: '67%' },
      { kind: 'cli', name: '1/3 rounds to 33%', input: '1/3\n', expected: '33%' },
      { kind: 'cli', name: '99/100 prints F', input: '99/100\n', expected: 'F' },
      { kind: 'cli', name: '1/100 prints E', input: '1/100\n', expected: 'E' },
      {
        kind: 'cli',
        name: 'Words are rejected and the user is prompted again',
        input: 'three/four\n3/4\n',
        expected: '75%',
      },
      {
        kind: 'cli',
        name: 'A zero denominator is rejected',
        input: '4/0\n1/4\n',
        expected: '25%',
      },
      {
        kind: 'cli',
        name: 'A fraction greater than one is rejected',
        input: '5/4\n1/4\n',
        expected: '25%',
      },
      {
        kind: 'cli',
        name: 'Decimal text is rejected',
        input: '1.5/3\n3/4\n',
        expected: '75%',
      },
      {
        kind: 'cli',
        name: 'A negative numerator is rejected',
        input: '-3/4\n1/4\n',
        expected: '25%',
      },
    ],
  },
  {
    id: 'taqueria',
    week: '3',
    title: 'Felipe’s Taqueria',
    tagline: 'Take a running order from a menu stored in a dictionary.',
    difficulty: 'Dictionaries + EOF',
    estimate: '18 min',
    entry: 'week3/taqueria/taqueria.py',
    overview: [
      'Felipe’s Taqueria in Harvard Square offers a menu of entrees. In this problem, you will let a user order items one per line and track the total cost after every addition.',
      'The user finishes their order by sending end-of-input (Ctrl+D in a normal terminal). In this studio, use the EOF button in the terminal input bar while the program is running.',
    ],
    requirements: [
      'Write your program in taqueria.py.',
      'Prompt the user for items, one per line, until end-of-input raises EOFError.',
      'After each valid item, print the running total prefixed with $ and formatted to two decimal places: Total: $X.XX.',
      'Treat input case-insensitively and match menu items by name. Ignore any input that is not on the menu.',
      'Use the menu below. Every item is titlecased.',
    ],
    examples: [
      { input: 'Taco\nTaco\nEOF', output: 'Total: $3.00\nTotal: $6.00' },
      { input: 'Baja Taco\nTortilla Salad\nEOF', output: 'Total: $4.25\nTotal: $12.25' },
      { input: 'Burger\nEOF', output: '(no output)' },
    ],
    hints: [
      'Store the menu in a dict: item name -> price in dollars.',
      'Wrap input() in try/except EOFError; break out of the loop when EOFError is raised.',
      'Normalize the user’s item with .title() before looking it up, so "baja taco" becomes "Baja Taco".',
      'Check if the item is in the menu before adding to the total, or use menu.get() and ignore None.',
      'Print f"Total: ${total:.2f}" after each valid item.',
    ],
    starter: TAQUERIA_STARTER,
    reference: {
      title: 'Felipe’s Taqueria menu',
      headers: ['Item', 'Price'],
      rows: TAQUERIA_ROWS,
    },
    checks: [
      {
        kind: 'cli',
        name: 'Two tacos total $6.00',
        input: 'Taco\nTaco\n',
        expected: 'Total: $3.00\nTotal: $6.00',
      },
      {
        kind: 'cli',
        name: 'Baja Taco and Tortilla Salad total $12.25',
        input: 'Baja Taco\nTortilla Salad\n',
        expected: 'Total: $4.25\nTotal: $12.25',
      },
      { kind: 'cli', name: 'An unknown item is ignored', input: 'Burger\n', expected: '' },
      {
        kind: 'cli',
        name: 'Input is case-insensitive',
        input: 'burrito\n',
        expected: 'Total: $7.50',
      },
      {
        kind: 'cli',
        name: 'Bowl and Nachos total $19.50',
        input: 'Bowl\nNachos\n',
        expected: 'Total: $8.50\nTotal: $19.50',
      },
      {
        kind: 'cli',
        name: 'Super Quesadilla is $9.50',
        input: 'super quesadilla\n',
        expected: 'Total: $9.50',
      },
      {
        kind: 'cli',
        name: 'Unknown items do not affect the running total',
        input: 'Taco\nBurger\nTaco\n',
        expected: 'Total: $3.00\nTotal: $6.00',
      },
    ],
  },
  {
    id: 'grocery',
    week: '3',
    title: 'Grocery List',
    tagline: 'Count repeated items until end-of-input and print a sorted shopping list.',
    difficulty: 'Dict counts + EOF',
    estimate: '18 min',
    entry: 'week3/grocery/grocery.py',
    overview: [
      'Suppose you are in the habit of making a list of items you need from the grocery store. Instead of a plain list, you will build a counted, alphabetized summary.',
      'Read items one per line until end-of-input, ignoring case when counting. Then print each item in uppercase, sorted alphabetically, with its count before it.',
    ],
    requirements: [
      'Write your program in grocery.py.',
      'Prompt the user for items, one per line, until end-of-input raises EOFError.',
      'Count items case-insensitively. If the user enters milk and Milk, that is two of the same item.',
      'Output the list in all uppercase, sorted alphabetically by item, one item per line.',
      'Prefix each line with the number of times that item was entered, followed by a space. Do not pluralize the item.',
    ],
    examples: [
      { input: 'mango\nstrawberry\nEOF', output: '1 MANGO\n1 STRAWBERRY' },
      { input: 'milk\nmilk\nEOF', output: '2 MILK' },
      { input: 'tortilla\nsweet potato\nEOF', output: '1 SWEET POTATO\n1 TORTILLA' },
    ],
    hints: [
      'Use a dict whose keys are uppercase item names and whose values are counts.',
      'Catch EOFError around input() to stop reading items.',
      'For each item, use counts[item] = counts.get(item, 0) + 1.',
      'sorted(counts) gives the keys in alphabetical order.',
      'Print f"{counts[item]} {item}" for each key in sorted(counts).',
    ],
    starter: GROCERY_STARTER,
    checks: [
      {
        kind: 'cli',
        name: 'Mango and strawberry are each listed once',
        input: 'mango\nstrawberry\n',
        expected: '1 MANGO\n1 STRAWBERRY',
      },
      { kind: 'cli', name: 'Two milks are counted', input: 'milk\nmilk\n', expected: '2 MILK' },
      {
        kind: 'cli',
        name: 'Items are sorted alphabetically',
        input: 'tortilla\nsweet potato\n',
        expected: '1 SWEET POTATO\n1 TORTILLA',
      },
      {
        kind: 'cli',
        name: 'Counting is case-insensitive',
        input: 'apple\nApple\nAPPLE\nbanana\n',
        expected: '3 APPLE\n1 BANANA',
      },
      { kind: 'cli', name: 'A single uppercase Milk becomes 1 MILK', input: 'Milk\n', expected: '1 MILK' },
    ],
  },
  {
    id: 'outdated',
    week: '3',
    title: 'Outdated',
    tagline: 'Convert American dates into the international YYYY-MM-DD format.',
    difficulty: 'Parsing',
    estimate: '22 min',
    entry: 'week3/outdated/outdated.py',
    overview: [
      'In the United States, dates are often written in month-day-year order, like 9/8/1636 or September 8, 1636. That order makes dates hard to sort and can be ambiguous.',
      'ISO 8601 uses year-month-day order: 1636-09-08. In this problem, you will convert either American format into ISO 8601 and keep asking until the user provides a valid date.',
    ],
    requirements: [
      'Write your program in outdated.py.',
      'Prompt the user for a date in month-day-year order, formatted like 9/8/1636 or September 8, 1636.',
      'In the word-month format, accept any month name from the list below.',
      'Output the date in YYYY-MM-DD format, with months and days padded to two digits.',
      'If the input is not a valid date in either format, prompt the user again.',
      'Assume every month has at most 31 days; you do not need to validate 28, 29, 30, or 31 days per month.',
    ],
    examples: [
      { input: '9/8/1636', output: '1636-09-08' },
      { input: 'September 8, 1636', output: '1636-09-08' },
      { input: '12/31/2025', output: '2025-12-31' },
      { input: 'May 5, 2024', output: '2024-05-05' },
    ],
    hints: [
      'Try the numeric format first: split on "/" and expect three integer parts. Catch ValueError if there are not exactly three or any part is not an integer.',
      'For the word format, split on spaces. The day is the middle token with its trailing comma removed; the year is the last token. Join the month words only if you support multi-word months (none are needed here).',
      'Store month names in a list: ["January", "February", ..., "December"]. Its index plus 1 is the month number.',
      'Validate that the month is 1–12 and the day is 1–31. If anything fails, loop and ask again.',
      'Format the result with f"{year:04}-{month:02}-{day:02}".',
    ],
    starter: OUTDATED_STARTER,
    reference: {
      title: 'Month names',
      headers: ['Number', 'Month'],
      rows: MONTH_ROWS,
    },
    checks: [
      { kind: 'cli', name: '9/8/1636 becomes 1636-09-08', input: '9/8/1636\n', expected: '1636-09-08' },
      {
        kind: 'cli',
        name: 'September 8, 1636 becomes 1636-09-08',
        input: 'September 8, 1636\n',
        expected: '1636-09-08',
      },
      { kind: 'cli', name: '12/31/2025 becomes 2025-12-31', input: '12/31/2025\n', expected: '2025-12-31' },
      { kind: 'cli', name: '1/1/2000 becomes 2000-01-01', input: '1/1/2000\n', expected: '2000-01-01' },
      { kind: 'cli', name: 'May 5, 2024 becomes 2024-05-05', input: 'May 5, 2024\n', expected: '2024-05-05' },
      { kind: 'cli', name: '02/03/2024 becomes 2024-02-03', input: '02/03/2024\n', expected: '2024-02-03' },
      {
        kind: 'cli',
        name: 'An invalid month reprompts',
        input: '23/6/1912\n9/8/1636\n',
        expected: '1636-09-08',
      },
      {
        kind: 'cli',
        name: 'An invalid day in word format reprompts',
        input: 'December 80, 1980\n9/8/1636\n',
        expected: '1636-09-08',
      },
      {
        kind: 'cli',
        name: 'Month 13 is rejected',
        input: '13/1/2024\n1/1/2024\n',
        expected: '2024-01-01',
      },
      {
        kind: 'cli',
        name: 'Month 0 is rejected',
        input: '0/1/2024\n1/1/2024\n',
        expected: '2024-01-01',
      },
      {
        kind: 'cli',
        name: 'Day 0 is rejected',
        input: '1/0/2024\n1/1/2024\n',
        expected: '2024-01-01',
      },
      {
        kind: 'cli',
        name: 'January 32 is rejected',
        input: 'January 32, 2024\n1/1/2024\n',
        expected: '2024-01-01',
      },
      {
        kind: 'cli',
        name: 'A missing comma in word format is rejected',
        input: 'September 8 1636\n9/8/1636\n',
        expected: '1636-09-08',
      },
    ],
  },
];

export const PROBLEMS: Problem[] = [...CORE_PROBLEMS, ...REST_PROBLEMS];

export function getProblem(id: string): Problem | undefined {
  return PROBLEMS.find((problem) => problem.id === id);
}
