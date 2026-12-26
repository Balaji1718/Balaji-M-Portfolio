# Balaji M - Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS, and
Framer Motion. The repository contains both a single-server Express/Vite runtime
and a Vercel serverless deployment surface.

## Runtime modes

### Local development and production server

`backend/src/server.js` is the single-server runtime:

- In development, Express mounts Vite middleware and serves the React app.
- In production, Express serves `frontend/dist` and API routes from the same
  process.
- API requests use `/api/*`.
- The default port is `5002`, from `backend/src/config/index.js`.

### Vercel serverless deployment

The repository also contains:

- `api/contact.js` - serverless contact handler.
- `api/health.js` - serverless health handler.
- `vercel.json` - build/output and SPA rewrite configuration.

These serverless functions are separate from the Express/Vite runtime.

## Repository structure

```text
.
├── api/
│   ├── contact.js
│   └── health.js
├── backend/
│   └── src/
│       ├── config/
│       │   └── index.js
│       ├── controllers/
│       │   └── contactController.js
│       ├── middleware/
│       │   └── errorHandler.js
│       ├── routes/
│       │   └── api.js
│       └── server.js
├── frontend/
│   ├── public/
│   │   ├── resume.pdf
│   │   └── projects/*
│   └── src/
│       ├── data/
│       ├── components/
│       └── ...
├── vercel.json
└── package.json
```

## Getting started

Prerequisites: Node.js 18+ and npm.

```powershell
npm install
npm run dev
```

The development server uses `http://localhost:5002`.

For a production-style local run:

```powershell
npm run build
npm start
```

## Environment variables

Names only:

- `RESEND_API_KEY`
- `RECIPIENT_EMAIL`
- `PORT`
- `NODE_ENV`

No secret values are included here.

## API endpoints

The Express runtime exposes:

- `GET /api/health`
- `POST /api/contact`

The Vercel serverless surface also contains `api/health.js` and
`api/contact.js`.

## Portfolio content

Personal content and project metadata are centralized in
`frontend/src/data/`. Project entries contain source links and demo links.

## Current Verification Status

No test suite exists in the repository. No build, test, lint, contact-email,
or live-host check is claimed as passed here.

## Known limitations

- `backend/src/controllers/contactController.js` inserts `name`, `email`,
  `subject`, and `message` into an HTML email template without escaping.
- `/api/contact` has no rate limiting.
- Project source links and demo URLs should be verified against current live
  hosts.
- The FindBack project entry uses the Android repository as its source link
  and a separate `FindBack-Official` web demo. These are distinct applications
  and should not be presented as the same repository.
