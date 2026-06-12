# AI Study Helper

AI Study Helper is a production-ready Next.js 15 App Router application that generates student-friendly study notes from any topic using the OpenAI Responses API.

## Features

- Easy-to-understand study notes
- Key concepts and important facts
- Five MCQs with answers
- Five short answer questions
- Revision notes
- One-click PDF download as `study-notes.pdf`
- Server-side OpenAI API route so the API key is never exposed to the browser

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file in the project root:

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.4-nano
```

`OPENAI_MODEL=gpt-5.4-nano` is the lowest-cost configuration for this study notes app. You can optionally choose a stronger model later:

```bash
OPENAI_MODEL=gpt-5.4-mini
```

## Vercel Deployment

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Add `OPENAI_API_KEY` in Vercel project settings under Environment Variables.
4. Add `OPENAI_MODEL=gpt-5.4-nano` to keep API costs low.
5. Deploy.

Vercel will detect Next.js automatically and run the standard build.

## Project Structure

```text
app/
  api/generate/route.js
  components/
  globals.css
  layout.js
  page.js
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
