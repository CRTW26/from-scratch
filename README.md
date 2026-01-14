# From First Principles Curriculum Scaffold

This repo provides a TypeScript-first scaffold for a 12-week "from first principles" curriculum. Each week lives under `weeks/` with consistent Node and browser entrypoints, plus shared runners for Node and a single Vite web app.

## Getting started

```bash
npm install
```

## Run a Node week

```bash
npm run week -- 1
```

## Run a browser week

```bash
npm run week:web -- 7
```

## Lint and format

```bash
npm run lint
npm run format
```

## Conventions

- Node entrypoint: `weeks/week-XX-<slug>/src/index.ts`
- Browser entrypoint: `weeks/week-XX-<slug>/src/web.ts`
- Add notes, constraints, and the "done" definition in each week README.

## Adding new notes

Use the week README to document the goal, build steps, constraints, and what "done" means for the week. This keeps expectations clear and makes progress reviewable.
