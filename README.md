# Agentic Mobile Ads Executor Showcase

Production-style showcase project for demonstrating full-stack coding ability using an AI-assisted mobile ad operations product concept.

## Repository Identity
- Name: `agentic-mobile-ads-executor-showcase`
- Description: `Portfolio-grade Next.js MVP for AI-agent mobile ads execution, analytics, and Vercel deployment.`

## Stack
- Next.js 15 (App Router)
- TypeScript (strict)
- Tailwind CSS
- Vercel deployment config

## Local Setup
```bash
npm install
npm run dev
```

## Quality Checks
```bash
npm run lint
npm run typecheck
npm run build
```

## Credential Safety
This repository intentionally ignores secret-bearing files:
- `.env`
- `.env.*` (except `.env.example`)
- `.vercel`
- private key/cert extensions

Use `.env.example` as a template for local environment variables.

## Deployment (Vercel)
Non-interactive deploy flow:
```bash
export VERCEL_TOKEN=your_token
vercel link --yes --token "$VERCEL_TOKEN"
vercel --prod --yes --token "$VERCEL_TOKEN"
```

## Existing Concept Docs
- `AGENTIC_MOBILE_ADS_EXECUTOR_CONCEPT.md`
