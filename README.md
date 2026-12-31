# CS50P Studio

[![CI](https://github.com/velostudioagency/cs50p-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/velostudioagency/cs50p-studio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

An open-source, VS Code-style interactive learning workspace for [CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/).

Read a short lesson, edit a real Python file, run it in an integrated terminal, and test your work with instant feedback — all in one browser window on your own machine.

![CS50P Studio lecture workspace](./docs/preview.png)

![CS50P Studio Python editor](./docs/editor-preview.png)

> **Unofficial project.** CS50P Studio is not affiliated with or endorsed by Harvard University or CS50. All lessons and local checks are written for this app. Official course videos, notes, problem sets, and grading belong to CS50.

## Why this exists

CS50P is a great course, but watching lectures and switching between a browser, an editor, and a terminal can slow down the first few weeks. This studio puts the whole practice loop in one place:

- **Learn** — focused lessons and quizzes for every week.
- **Code** — a CodeMirror editor with the starter files already there.
- **Run** — a real Python 3 terminal that supports interactive `input()` and EOF.
- **Prove it** — local checks that behave like a friendly `check50`, with exact feedback.
- **Finish** — a guided Final Project capstone with manual completion.

## What is included

All ten CS50P weeks are playable:

| Week | Topic | Lessons | Problem set |
| --- | --- | --- | --- |
| Week 0 | Functions, Variables | 7 lessons + Lecture 0 | Indoor Voice, Playback Speed, Making Faces, Einstein, Tip Calculator |
| Week 1 | Conditionals | 7 lessons + Lecture 1 | Deep Thought, Home Federal Savings Bank, File Extensions, Math Interpreter, Meal Time |
| Week 2 | Loops | 7 lessons + Lecture 2 | camelCase, Coke Machine, Just setting up my twttr, Vanity Plates, Nutrition Facts |
| Week 3 | Exceptions | 7 lessons + Lecture 3 | Fuel Gauge, Felipe’s Taqueria, Grocery List, Outdated |
| Week 4 | Libraries | 7 lessons + Lecture 4 | Emoji, Frank Ian and Glen’s Letters, Bitcoin Price Index, Adieu Adieu, Guessing Game, Little Professor |
| Week 5 | Unit Tests | 7 lessons + Lecture 5 | Testing my twttr, Back to the Bank, Re-requesting a Vanity Plate, Refueling |
| Week 6 | File I/O | 7 lessons + Lecture 6 | Lines of Code, Pizza Py, Scourgify, CS50 Shirtificate |
| Week 7 | Regular Expressions | 7 lessons + Lecture 7 | NUMB3RS, Watch on YouTube, Working 9 to 5 |
| Week 8 | Object-Oriented Programming | 7 lessons + Lecture 8 | Seasons of Love, Cookie Jar |
| Week 9 | Et Cetera | 7 lessons + Lecture 9 | Final Project capstone |

**70 lessons. 39 problems. 2 themes.**

### Highlights

- **VS Code-style shell** — working menus, activity bar, week-aware explorer, file-type icons, tabs, breadcrumbs, status bar, and settings.
- **Focused Python editor** — CodeMirror editor styled with VS Code Dark+ colors, Python syntax highlighting, indentation guides at every level, a minimap, double-click word selection, and matching-occurrence highlights.
- **Workspace navigation** — drag to reorder tabs, middle-click to close a tab, and press `Ctrl+P` for Quick Open fuzzy file search.
- **Session restore** — open tabs, the active file, selected week, sidebar, and terminal state are remembered when you come back.
- **Real Python execution** — a local WebSocket terminal runs Python 3 on your machine with stdin and an EOF button.
- **Flexible local checks** — exact output matching, `contains` and regex checks, function-level checks, and class checks with properties and expected exceptions.
- **Practice data included** — every week has runnable example files; Week 6 includes sample text, CSV, and Python files for file problems.
- **Final Project capstone** — guidance, starter structure, and manual completion in Week 9.
- **Progress database** — completed lessons, quiz answers, solved problems, file edits, theme, and workspace state are saved to a server-side SQLite database. A recovery code restores progress after clearing browser data or switching devices.
- **Two themes** — *Midnight* (classic VS Code dark) and *Harvard* (warm ivory chrome, crimson accents, parchment reading surfaces, and serif academic typography).
- **CS50P Shorts** grouped by week and linked to the official pages.

## Quick start

Requirements: **Node.js 22+** (Node 24 LTS recommended) and **Python 3.10+**.

```bash
git clone https://github.com/velostudioagency/cs50p-studio.git
cd cs50p-studio
npm install
npm run build
npm start
```

Open http://127.0.0.1:4173.

**Windows shortcut:** double-click `start.bat` (or run `start.bat` in a terminal). It checks for Node and Python, installs or builds if needed, skips any occupied port starting at 4173, starts the server, and opens your browser. Set `CS50P_NO_OPEN=1` to suppress the browser launch.

For hot reload during development:

```bash
npm run dev
# UI: http://localhost:5173
```

## Progress database

The server keeps progress in SQLite at `data/cs50p-studio.sqlite` by default. The file is created automatically and ignored by git. Override the location with `DATA_DIR` (directory) or `DB_PATH` (full file path).

Each browser gets an httpOnly sync cookie and a local cache, so progress, file edits, quiz answers, solved problems, theme, open tabs, active file, selected week, sidebar, and terminal state survive refreshes and server restarts. **Settings → Progress database** shows a 12-character recovery code — enter that code in another browser to load the same progress and workspace. Clearing all browser data removes the cookie, but the recovery code still restores your workspace from the server.

```bash
DATA_DIR=/var/lib/cs50p npm start
# or
DB_PATH=/var/lib/cs50p/progress.sqlite npm start
```

The recovery code is a private capability key, not a user account or authentication system. Do not post it publicly. For a public multi-user deployment, pair it with proper authentication and rate limiting.

## Themes

Switch between **Midnight** (VS Code dark) and **Harvard** (warm ivory chrome, crimson accents, and serif reading surfaces) using the pill in the title bar, **Settings → Appearance**, the **View** menu, or the command palette. Your choice is saved with your progress.

## How checking works

The server runs your saved workspace files with Python 3 in isolated temporary folders. Prompts passed to `input()` are accepted without being treated as output, so solutions with or without explicit prompts both pass.

- **CLI checks** compare the program’s output with expected output. They can also use `contains` or `regex` mode.
- **Function checks** import your functions and call them directly.
- **Class checks** construct objects, call methods, read properties, and verify that invalid operations raise the expected exception.
- **EOF programs** are fed their entire input automatically.
- **Final Project** is marked complete manually.

Every problem page links to the official CS50 problem set. These built-in checks are practice help, not official grading.

### Studio adaptations

A few Week 4–6 problems use offline, standard-library versions so every check runs without third-party packages or network access:

- Emoji uses a local alias map instead of the `emoji` package.
- Frank, Ian and Glen’s Letters uses a built-in block-letter font instead of `pyfiglet`.
- Bitcoin Price Index uses a fixed reference rate.
- Lines of Code, Pizza Py, and Scourgify prompt for file names instead of using `sys.argv`.
- CS50 Shirtificate outputs an SVG instead of a PDF.

The official versions and submission links are always one click away from each problem page.

## Deploy your own

The app is a small Node server plus Python. A `Dockerfile` and `render.yaml` are included for an easy hosted demo.

### Docker

```bash
docker build -t cs50p-studio .
docker run --rm -p 4173:4173 -v cs50p-data:/app/data cs50p-studio
```

Open http://127.0.0.1:4173. The named volume keeps the SQLite database across container restarts.

### Render

Create a new Render **Web Service** from the repository. Render will detect the Dockerfile. Set `HOST=0.0.0.0` and let Render supply `PORT`; the included `render.yaml` does this for you. Render’s free instances have an ephemeral filesystem, so attach a persistent disk mounted at `/app/data` (a paid instance type is required) if you need saved progress to survive deploys.

> **Hosted security note:** this app executes arbitrary Python submitted by visitors. It is designed for local use and demos. Before exposing it widely, add rate limits and stronger process/container isolation. See [SECURITY.md](./SECURITY.md).

## Project layout

```
server/index.ts              Express API, grading runner, interactive WebSocket terminal
server/db.ts                 SQLite progress database and recovery codes
src/App.tsx                  Workspace state, tabs, week selection, progress, shortcuts
src/data/course.ts           Core lessons for Weeks 0, 2, 3 + lectures and shorts
src/data/course-rest.ts      Lessons for Weeks 1, 4–9
src/data/problems.ts         Core problem specs + check type definitions
src/data/problems-rest.ts    Problems for Weeks 1, 4–9 and the Final Project
src/data/curriculum.ts       Week metadata and helper lookups
src/data/workspace.ts        Default workspace files and core practice starters
src/data/workspace-rest.ts   Practice files and sample data for Weeks 1, 4–9
src/components/              VS Code-style UI components, including the editor, tabs, and Quick Open
src/index.css                VS Code Dark+ editor styling and the Midnight and Harvard themes
tests/db.test.ts             SQLite progress and recovery-code tests
Dockerfile                   Container image for local or hosted deployment
render.yaml                  One-click Render blueprint
```

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `F5` or `Ctrl+Enter` | Run current Python file |
| `Ctrl+Shift+P` | Command palette |
| `Ctrl+P` | Quick Open file search |
| `` Ctrl+` `` | Toggle terminal |
| `Ctrl+B` | Toggle sidebar |
| `Enter` | Send input to a running program |
| EOF button | Send end-of-input to a running program |
| Double-click | Select a word and highlight its matching occurrences |
| Drag a tab | Reorder tabs |
| Middle-click a tab | Close the tab |

## Documentation

- [CONTRIBUTING.md](./CONTRIBUTING.md) — local setup, project layout, how to add problems, and verification steps.
- [SECURITY.md](./SECURITY.md) — how code runs, how progress is stored, and deployment hardening notes.
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) — community expectations.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) for setup, structure, and verification notes. By participating, you agree to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).

For security issues, please follow [SECURITY.md](./SECURITY.md) instead of opening a public issue.

## License

Code and original lesson content in this repository are released under the [MIT License](./LICENSE). CS50, CS50P, and Harvard marks and official course material belong to their respective owners.
