# Deployment Guide

mmnext-voice-studio has **one** deployment path: a single container running
the Express server (`server.ts` → `dist/server.cjs`), which serves both the
API routes and the built React frontend. Firestore/Auth stay on Firebase.

> The old Firebase Hosting + `/api/**` Cloud Functions rewrite was removed:
> `functions/api/index.js` was only a health-check stub, so that path could
> never serve the real API. The `functions/` folder is unused and can be
> deleted. `firebase.json` now only configures Firestore rules + emulator.

## Local development

Package manager is **Bun** (`bun.lock` is the lockfile).

```bash
bun install
cp .env.example .env   # fill in values; .env is gitignored, never commit it
bun run dev            # http://localhost:3000
bun run lint           # tsc --noEmit
bun run build          # dist/ (frontend) + dist/server.cjs (backend)
bun run start          # production server
```

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Optional shared server key for text/casting/TTS. Image/video always requires the user's own key (BYOK). |
| `FIREBASE_PROJECT_ID` | Project used to verify Firebase ID tokens server-side. |
| `FIREBASE_WEB_API_KEY` | Web API key for token lookup. Restrict it in Google Cloud Console (API + HTTP referrer restrictions). |
| `GEMINI_DAILY_FREE_LIMIT` / `GEMINI_USER_DAILY_LIMIT` | Daily server-key quota in weighted units (text=1, TTS=2, Pro-class=5). |
| `PORT` | Listen port (Cloud Run sets this automatically). |

## Deploy to Cloud Run

```bash
printf '%s' "$GEMINI_API_KEY" | gcloud secrets create gemini-api-key --data-file=-

gcloud run deploy mmnext-voice-studio \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --set-secrets GEMINI_API_KEY=gemini-api-key:latest \
  --set-env-vars NODE_ENV=production,FIREBASE_PROJECT_ID=mmnext-saas
```

`--source .` builds the repo `Dockerfile`. Cloud Run must allow
unauthenticated HTTP because the app itself verifies Firebase ID tokens on
every `/api/*` route (except `/api/health`).

Note: the daily quota counter lives in `/tmp`, so it resets on instance
restart and is per-instance. Keep max instances low, or move the counter to
Firestore/Redis before scaling out.

## Deploy Firestore rules

```bash
firebase deploy --only firestore:rules
```

## Manual steps after deploying these changes

1. **Restrict the Firebase Web API key** in Google Cloud Console
   (APIs & Services → Credentials): limit APIs and HTTP referrers.
2. **Google OAuth consent screen**: Drive now requests only `drive.file`.
   Remove the old broad Drive scopes; users re-consent on next Drive connect.
3. **Legacy stored Gemini keys**: older versions saved user keys in
   Firestore/localStorage. The app now deletes the localStorage copy and
   nulls the Firestore field on sign-in; rules only allow clearing it.
   Keys are kept only in `sessionStorage` for the browser session.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs install, typecheck, and
build on pushes to `main` and PRs. `firestore.rules.test.ts` is test-case
data without a runner, so no rules test runs yet.

## Troubleshooting

| Issue | Solution |
|---|---|
| Build fails | `bun install --frozen-lockfile`, then `bun run build` |
| API 401 | Check `FIREBASE_PROJECT_ID` / `FIREBASE_WEB_API_KEY`; user needs a verified email |
| API 403 on image/video | Expected without a personal Gemini API key (BYOK-only) |
| Firestore denied | `firebase deploy --only firestore:rules` |
