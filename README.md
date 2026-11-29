# Exam Platform — Web App

Web app for an **online exam platform**: an admin panel for building question banks and exams,
and a public exam-taking experience for candidates, who open a shared link and take the exam in a
locked-down browser view.

The API is [`exam-backend`](https://github.com/aligulmaliyev/exam-backend).

![Admin sign-in](docs/login.png)

## Features

**Admin panel**

- Dashboard with statistics.
- Question bank: eight question types (multiple choice, multi-select, true/false, fill in the
  blank, short answer, essay, matching, ordering) with difficulty levels.
- Exams: build, publish, close, reopen and duplicate; share the public link.
- Attempts: review answers, grade open questions, and read the proctoring report.

**Exam taking**

- Candidates join from a public link; no account needed.
- Timed attempts with answers saved as they go and automatic submission when time is up.
- Lockdown mode: fullscreen, and leaving the tab, copying, pasting or opening the context menu are
  blocked or reported to the proctoring log.

## Tech stack

- React 19, TypeScript, Vite
- Tailwind CSS 4 and [shadcn/ui](https://ui.shadcn.com/) components
- TanStack Query and TanStack Table
- React Router 7, Zustand, React Hook Form + Zod, Axios

## Getting started

Requirements: Node.js 20+, npm, and a running [`exam-backend`](https://github.com/aligulmaliyev/exam-backend)
(its `docker compose up` starts the API on port 8080).

```bash
cp .env.example .env
npm install
npm run dev          # http://localhost:5173
```

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Base URL of the API, e.g. `http://localhost:8080/api/v1` |

### Docker

```bash
docker build --build-arg VITE_API_URL=http://localhost:8080/api/v1 -t exam-fe .
docker run -p 8081:80 exam-fe
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run lint` | ESLint |
| `npm run preview` | Serve the production build locally |

## License

[MIT](LICENSE)
