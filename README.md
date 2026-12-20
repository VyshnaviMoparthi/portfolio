# Portfolio

My portfolio site, with a chat that answers questions about my work and shows which section each answer came from.

Next.js, TypeScript, Tailwind CSS and Gemini.

## Run it

```bash
npm install
cp .env.example .env.local   # add a free Gemini key, or leave it blank for saved answers
npm run dev                  # http://localhost:3000
```

Tests: `npm test`

## How the chat works

- Project pages come from `lib/projects.ts`.
- All chat facts live in `lib/profile.ts`. They are small enough to send with every question, so there is no vector database.
- The model must reply with an answer and the ids of the facts it used. Ids that don't exist are dropped.
- Questions about pay, work authorization and start dates get a fixed reply in code. The model never answers them.
- The Gemini key stays on the server in `app/api/chat/route.ts`.
- If Gemini is still failing after one retry, or out of quota, visitors get a short saved answer, and the chat says so.
- Question length, history and requests per minute are limited. The per-minute limit is kept in memory, so it is per server instance.

## Deploy

Import the repository in Vercel and add `GEMINI_API_KEY` under Environment Variables.
