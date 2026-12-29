import { PROBLEMS } from './problems';
import { EXTRA_EXAMPLES } from './workspace-rest';

export const DEFAULT_RUN_PATH = 'week0/examples/hello.py';

const README = `# CS50P Studio

An interactive, VS Code-style workspace for CS50's Introduction to Programming with Python.

## Available weeks
- Week 0 — Functions, Variables
- Week 1 — Conditionals
- Week 2 — Loops
- Week 3 — Exceptions
- Week 4 — Libraries
- Week 5 — Unit Tests
- Week 6 — File I/O
- Week 7 — Regular Expressions
- Week 8 — Object-Oriented Programming
- Week 9 — Et Cetera + Final Project

## Start here
1. Pick a week with the week switcher in the Explorer panel.
2. Open the Learn panel and work through that week's lessons.
3. Press F5 (or click Run) to execute the active Python file.
4. In the terminal, type input for a running program and press Enter.
5. Press the EOF button in the terminal when a program reads until end-of-input.
6. Open the Problems panel to solve that week's problem set and run the built-in checks.

## Sample data
Week 6 includes small files for file practice:
- week6/lines/sample.py and blank.py
- week6/pizza/sicilian.csv
- week6/scourgify/before.csv

## Course links
- Course: https://cs50.harvard.edu/python/
- Notes and problem sets: https://cs50.harvard.edu/python/weeks/

Your edits and progress are saved in this browser. Official CS50 submission is done separately through cs50.dev (submit50).
`;

export const EXAMPLE_STARTERS: Record<string, string> = {
  'week0/examples/hello.py': `# Try it: change the message and add a second print().
print("hello, world")
`,
  'week0/examples/variables.py': `# Try it: ask for a name and a favorite food,
# then print a sentence that uses both variables.
name = input("What's your name? ")
print("hello,", name)
`,
  'week0/examples/strings.py': `# Try it: clean up the input with .strip() and .title().
name = input("What's your name? ")
print(f"hello, {name}")
`,
  'week0/examples/numbers.py': `# Try it: convert the input to int and add 1.
x = int(input("What's x? "))
print("x + 1 =", x + 1)
`,
  'week0/examples/functions.py': `def main():
    x = int(input("What's x? "))
    print("x squared is", square(x))


def square(n):
    return n * n


main()
`,
  'week2/examples/while.py': `# Try it: change the starting number, then run it.
count = 3
while count > 0:
    print(count)
    count -= 1
print("Liftoff!")
`,
  'week2/examples/for.py': `# Try it: add the numbers from 1 through 10.
total = 0
for number in range(1, 5):
    total += number
print("Total:", total)
`,
  'week2/examples/lists.py': `# Try it: read three scores, store them in a list, and print the average.
scores = []
for i in range(3):
    scores.append(int(input("Score: ")))
print(f"Average: {sum(scores) / len(scores):.2f}")
`,
  'week2/examples/dicts.py': `# Try it: add another fruit to the dictionary and look it up.
calories = {"apple": 130, "banana": 110, "avocado": 50}
fruit = input("Fruit: ").lower()
if fruit in calories:
    print(f"Calories: {calories[fruit]}")
else:
    print("Not in the table.")
`,
  'week2/examples/patterns.py': `# Try it: change the number of rows and columns.
for row in range(4):
    for col in range(6):
        print("*", end="")
    print()
`,
  'week3/examples/debug.py': `# This program has one bug. Run it, read the traceback, then fix it.
age = input("Age: ")
print("Next year you will be", age + 1)
`,
  'week3/examples/try.py': `# Try it: run with a number, then with words.
try:
    x = int(input("Number: "))
    print(10 / x)
except ValueError:
    print("That is not an integer.")
except ZeroDivisionError:
    print("Cannot divide by zero.")
`,
  'week3/examples/robust.py': `# Try it: enter a negative number, a word, and then a valid age.
def get_age():
    while True:
        try:
            age = int(input("Age: "))
        except ValueError:
            print("Whole number, please.")
            continue
        if 0 <= age <= 120:
            return age
        print("Age must be between 0 and 120.")


print(f"Age: {get_age()}")
`,
  'week3/examples/raise.py': `# Try it: call square with a negative number and catch the error.
def square(n):
    if n < 0:
        raise ValueError("n must be non-negative")
    return n * n


try:
    print(square(-3))
except ValueError as error:
    print(f"Could not square: {error}")
`,
  'week3/examples/patterns.py': `# Try it: turn this into a reusable get_positive_int helper.
def get_positive_int():
    while True:
        try:
            value = int(input("Positive integer: "))
        except ValueError:
            print("Not an integer.")
            continue
        if value > 0:
            return value
        print("Must be positive.")


print(get_positive_int())
`,
};

Object.assign(EXAMPLE_STARTERS, EXTRA_EXAMPLES);

export const STARTERS: Record<string, string> = {
  'README.md': README,
  ...EXAMPLE_STARTERS,
  ...Object.fromEntries(PROBLEMS.map((problem) => [problem.entry, problem.starter])),
};

export function buildInitialFiles(): Record<string, string> {
  return { ...STARTERS };
}

export function getStarter(path: string): string {
  return STARTERS[path] ?? '';
}
