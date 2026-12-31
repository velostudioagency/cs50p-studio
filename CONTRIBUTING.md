# Contributing to CS50P Studio

Thanks for helping make CS50P Studio better. This is an unofficial, community-built practice workspace for CS50's Introduction to Programming with Python. Course content, lectures, problem sets, and CS50 branding belong to CS50.

## Local setup

Requirements: Node.js 22 or newer (Node 24 LTS recommended) and Python 3.10 or newer.

```bash
git clone https://github.com/velostudioagency/cs50p-studio.git
cd cs50p-studio
npm install
npm run build
npm start
```

Open http://127.0.0.1:4173. For hot reload, use `npm run dev`.

## Where things live

| Area | Files |
| --- | --- |
| Lessons, quizzes, lectures, shorts | `src/data/course.ts`, `src/data/course-rest.ts` |
| Problem definitions and checks | `src/data/problems.ts`, `src/data/problems-rest.ts` |
| Week metadata | `src/data/curriculum.ts` |
| Starter files and practice data | `src/data/workspace.ts`, `src/data/workspace-rest.ts` |
| Grading and interactive terminal | `server/index.ts` |
| SQLite progress, recovery codes, and snapshot sanitization | `server/db.ts`, `tests/db.test.ts` |
| UI components and workspace interactions | `src/components/` |
| VS Code Dark+ editor styling and themes | `src/index.css` |

## Adding or editing a problem

1. Add a `Problem` object in `src/data/problems.ts` (Weeks 0, 2, 3) or `src/data/problems-rest.ts` (Weeks 1 and 4 to 9).
2. Give it a unique `id`, a `week`, an `entry` path, starter code, examples, hints, and at least one check.
3. Use `cli` checks for full-program output or `functions` checks for functions and classes.
4. Keep starter code incomplete so a new learner starts with real work to do.
5. Test both a reference solution (should pass) and the starter (should fail).

Checks support:

- `cli`: `expected` output, with optional `mode: 'contains' | 'regex'`.
- `functions`: call functions, constructors, methods, and properties with optional `throws` for expected exceptions.
- `capstone`: set `capstone: true` for a manual completion problem such as the final project.

Only use packages available in a standard Python install for built-in checks. Anything third-party should be a clearly labelled studio adaptation with an offline standard-library path.

## Verification before opening a pull request

```bash
npm test
npm run build
```

Also run the app and exercise the lesson or problem you changed from the UI. If you add a graded problem, include the manual verification you used in your pull request description. Changes that touch persistence should also verify that progress survives a refresh or server restart.

## Style

- TypeScript and React with the conventions already in `src/`.
- Python starters are PEP 8-compatible and use 4 spaces.
- Keep copy clear, direct, and beginner-friendly.
- Preserve the unofficial/CS50 disclaimer and never present local checks as official grades.

## Community

Be respectful and constructive. Harassment or exclusionary behaviour is not welcome. Maintainers may remove comments or contributions that violate that standard.

## License

By contributing, you agree that your contributions are licensed under the MIT License in [LICENSE](./LICENSE).
