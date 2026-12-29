export const EXTRA_EXAMPLES: Record<string, string> = {
  'week1/examples/compare.py': `# Try it: change the numbers and predict each result before running.
x = int(input("x: "))
y = int(input("y: "))

if x < y:
    print("x is less than y")
if x == y:
    print("x is equal to y")
if x > y:
    print("x is greater than y")
`,
  'week1/examples/grades.py': `# Try it: test 95, 82, 71, and 60.
score = int(input("Score: "))

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(f"Grade: {grade}")
`,
  'week1/examples/match.py': `# Try it: type start, stop, and something unknown.
command = input("Command: ").strip().lower()

match command:
    case "start" | "go":
        print("Starting...")
    case "stop" | "quit":
        print("Stopping...")
    case _:
        print("Unknown command")

day = input("Day: ").strip().lower()
if day in ["saturday", "sunday"]:
    print("Weekend")
else:
    print("Weekday")
`,
  'week1/examples/validation.py': `# Try it: enter "  FORTY-TWO  " and then "what?".
answer = input("Answer: ").strip().lower()
if answer in ["42", "forty-two", "forty two"]:
    print("Yes")
else:
    print("No")
`,
  'week1/examples/style.py': `# Try it: refactor this nested decision into a helper.
def can_sleep_in(day):
    day = day.strip().lower()
    if day == "saturday":
        return True
    elif day == "sunday":
        return True
    else:
        return False


print(can_sleep_in(input("Day: ")))
`,
  'week4/examples/imports.py': `# Try it: change the circle radius and the chosen colour.
import math
from random import choice

radius = 3
print("Area:", round(math.pi * radius ** 2, 2))
print("Colour:", choice(["crimson", "gold", "navy"]))
`,
  'week4/examples/random_practice.py': `# Try it: change the number of rolls and the seed.
import random
import statistics

random.seed(7)
rolls = [random.randint(1, 6) for _ in range(10)]
print("Rolls:", rolls)
print("Mean:", statistics.mean(rolls))
print("Coin:", random.choice(["heads", "tails"]))
`,
  'week4/examples/api.py': `# This demo parses a sample API response offline.
# On cs50.dev: pip install requests, then use requests.get(url).json().
import json

payload = '{"title": "CS50P", "sections": 10, "free": true}'
data = json.loads(payload)
print(data["title"], "has", data["sections"], "sections")
`,
  'week4/examples/packages.py': `# A quick reminder of the pip workflow.
print("Install:  python -m pip install requests")
print("List:     python -m pip list")
print("Freeze:   python -m pip freeze > requirements.txt")
print("The studio keeps practice files offline by using standard-library code.")
`,
  'week4/examples/argparse_demo.py': `# Our terminal runs files without extra arguments, so inspect sys.argv.
import sys

print("This script is:", sys.argv[0])
print("Arguments:", sys.argv[1:])
`,
  'week5/examples/asserts.py': `# Try it: add an assertion that fails on purpose, then fix it.
def square(n):
    return n * n


assert square(2) == 4
assert square(-3) == 9
print("All assertions passed.")
`,
  'week5/examples/test_demo.py': `# A test file that runs with plain Python.
def shorten(word):
    return "".join(char for char in word if char.lower() not in "aeiou")


def test_shorten():
    assert shorten("Twitter") == "Twttr"
    assert shorten("AEIOU") == ""
    assert shorten("CS50") == "CS50"


test_shorten()
print("test_shorten passed.")
`,
  'week5/examples/raises_demo.py': `# Try it: make the failure and success paths visible.
def convert(fraction):
    x, y = fraction.split("/")
    x, y = int(x), int(y)
    if y == 0:
        raise ZeroDivisionError("denominator cannot be zero")
    return round(100 * x / y)


for value in ["3/4", "1/0", "cat/dog"]:
    try:
        print(value, "->", convert(value))
    except (ValueError, ZeroDivisionError) as error:
        print(value, "raised", type(error).__name__)
`,
  'week5/examples/edge_cases.py': `# Try it: decide what average() should do for an empty list.
def average(values):
    if not values:
        return None
    return sum(values) / len(values)


for sample in [[10, 20, 30], [5], []]:
    print(sample, "->", average(sample))
`,
  'week5/examples/organize.py': `# Each test builds its own data, so order never matters.
def make_stack():
    return []


def test_push():
    stack = make_stack()
    stack.append(1)
    assert stack == [1]


def test_pop():
    stack = make_stack()
    stack.append(2)
    assert stack.pop() == 2


test_push()
test_pop()
print("Independent tests passed.")
`,
  'week6/examples/notes.txt': `CS50P Studio
Files are just text on disk.
Read them, edit them, and write them back.
`,
  'week6/examples/read_file.py': `# Try it: add a line to notes.txt and run again.
with open("notes.txt", encoding="utf-8") as file:
    for line in file:
        print(line.rstrip())
`,
  'week6/examples/write_file.py': `# Try it: run twice and watch the append grow.
with open("diary.txt", "a", encoding="utf-8") as file:
    file.write("Day 1: learned to write files.\\n")

with open("diary.txt", encoding="utf-8") as file:
    print(file.read())
`,
  'week6/examples/people.csv': `name,house
Hannah Abbott,Gryffindor
Cedric Diggory,Hufflepuff
Luna Lovegood,Ravenclaw
`,
  'week6/examples/read_csv.py': `import csv

with open("people.csv", newline="", encoding="utf-8") as file:
    for row in csv.DictReader(file):
        print(f"{row['name']} is in {row['house']}")
`,
  'week6/examples/paths.py': `from pathlib import Path

here = Path(__file__).parent
notes = here / "notes.txt"
print("Exists:", notes.exists())
print("Name:", notes.name)
print("Suffix:", notes.suffix)
print(notes.read_text(encoding="utf-8").splitlines()[0])
`,
  'week6/examples/images.py': `# Pillow is third-party, so this practice file just shows the workflow:
# from PIL import Image
# image = Image.open("shirt.png")
# print(image.size, image.mode)
# image.resize((200, 200)).save("thumb.png")
print("Install Pillow with: python -m pip install pillow")
print("Images are grids of pixels; Pillow lets you open, crop, resize, and save them.")
`,
  'week6/lines/sample.py': `# A tiny example file for Lines of Code
import sys

# Another comment
print("hello")
print("world")
`,
  'week6/lines/blank.py': `# This file has only comments
# and blank lines

# Nothing here should be counted.
`,
  'week6/pizza/sicilian.csv': `Sicilian Pizza,Small,Large
Cheese,$25.50,$39.95
Pepperoni,$27.50,$41.95
`,
  'week6/scourgify/before.csv': `name,house,birth
"Abbott, Hannah",Gryffindor,1930-06-05
"Potter, Harry",Gryffindor,1980-07-31
`,
  'week7/examples/basics.py': `import re

print(bool(re.search(r"cat", "a cat")))
print(bool(re.search(r"ca+t", "caat")))
print(bool(re.fullmatch(r"hi!", "hi!")))
print(bool(re.fullmatch(r"hi!", "hi! there")))
`,
  'week7/examples/classes.py': `import re

print(bool(re.fullmatch(r"[A-Z]{2}", "CS")))
print(bool(re.fullmatch(r"[A-Z]{2}", "Cs")))
print(bool(re.fullmatch(r"\\d{3}-\\d{3}", "555-123")))
print(bool(re.fullmatch(r"^[a-z0-9_]+$", "snake_case_42")))
`,
  'week7/examples/groups.py': `import re

match = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", "2024-06-15")
if match:
    print(match.group(0))
    print(match.group(1), match.group(2), match.group(3))
print(re.findall(r"#\\w+", "hi #cs50 #python"))
`,
  'week7/examples/validate.py': `import re


def is_ipv4(text):
    parts = text.split(".")
    if len(parts) != 4:
        return False
    for part in parts:
        if not re.fullmatch(r"(0|[1-9]\\d{0,2})", part):
            return False
        if int(part) > 255:
            return False
    return True


for address in ["127.0.0.1", "1.2.3", "256.1.1.1", "1.2.3.01"]:
    print(address, is_ipv4(address))
`,
  'week7/examples/substitute.py': `import re

text = "Call 555-1234 or 555-5678"
print(re.sub(r"\\d{3}-\\d{4}", "[redacted]", text))
print(re.findall(r"\\d{3}-\\d{4}", text))
print(re.split(r",\\s*", "red, green, blue"))
print(re.sub(r"(\\w+) (\\w+)", r"\\2 \\1", "Ada Lovelace"))
`,
  'week8/examples/point.py': `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def distance(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5


p = Point(3, 4)
print("Point:", p.x, p.y)
print("Distance from origin:", p.distance())
`,
  'week8/examples/counter.py': `class Counter:
    def __init__(self):
        self.count = 0

    def increment(self):
        self.count += 1

    def reset(self):
        self.count = 0


clicker = Counter()
clicker.increment()
clicker.increment()
print("Count:", clicker.count)
clicker.reset()
print("After reset:", clicker.count)
`,
  'week8/examples/temperature.py': `class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32


temp = Temperature(25)
print("Celsius:", temp.celsius)
print("Fahrenheit:", temp.fahrenheit)
`,
  'week8/examples/class_members.py': `class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, fahrenheit):
        return cls((fahrenheit - 32) * 5 / 9)

    @staticmethod
    def is_freezing(celsius):
        return celsius <= 0


print(Temperature.from_fahrenheit(212).celsius)
print(Temperature.is_freezing(-4))
`,
  'week8/examples/vector.py': `class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __eq__(self, other):
        return isinstance(other, Vector) and self.x == other.x and self.y == other.y


a = Vector(1, 2)
b = Vector(1, 2)
print(a)
print(a == b)
`,
  'week9/examples/sets.py': `python_crew = {"Ada", "Grace", "Alan"}
math_crew = {"Alan", "Katherine"}

print("Both:", python_crew & math_crew)
print("Either:", sorted(python_crew | math_crew))
print("Only Python:", python_crew - math_crew)
print("Unique values:", len({1, 2, 2, 3}))
`,
  'week9/examples/globals.py': `SPEED_OF_LIGHT = 299_792_458
count = 0


def increment():
    global count
    count += 1


increment()
increment()
print("count:", count)
print("Metres in one second of light:", SPEED_OF_LIGHT)
`,
  'week9/examples/types.py': `def greet(name: str) -> str:
    return f"Hello, {name}!"


def find_user(name: str) -> str | None:
    users = {"ada": "Ada Lovelace"}
    return users.get(name.lower())


def average(values: list[float]) -> float:
    return sum(values) / len(values)


print(greet("Ada"))
print(find_user("Ada"))
print(average([10, 20, 30]))
`,
  'week9/examples/argparse_demo.py': `import argparse

parser = argparse.ArgumentParser(description="Add two numbers")
parser.add_argument("x", type=int)
parser.add_argument("y", type=int)
parser.add_argument("-v", "--verbose", action="store_true")
args = parser.parse_args()

print(args.x + args.y)
if args.verbose:
    print(f"Computed {args.x} + {args.y}")
`,
  'week9/examples/project_plan.py': `# Draft your final project plan in the strings below.
name = "My project"
problem = "What problem does it solve?"
inputs = "What does the user provide?"
outputs = "What does the program produce?"
features = ["core feature", "polish feature"]

print(f"Project: {name}")
print(f"Problem: {problem}")
print(f"Inputs: {inputs}")
print(f"Outputs: {outputs}")
print("Features:", ", ".join(features))
`,
};
