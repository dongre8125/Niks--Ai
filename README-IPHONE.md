# Niks AI — iPhone setup (no Mac)

This is a starter Progressive Web App (PWA) project. It can be added to an iPhone Home Screen from Safari after it is deployed to an HTTPS website.

## What is included
- Mobile-first Niks AI interface
- FMGE Mentor, Personal Assistant, Study Planner and Research modes
- Voice dictation where Safari supports the Web Speech API (iPhone keyboard dictation is an alternative)
- File picker for PDFs and images (actual PDF extraction/image understanding is not wired up yet)
- Netlify serverless chat endpoint using the OpenAI Responses API
- PWA manifest and service worker

## Important before use
This is a working starter, not a fully finished production app. The AI chat requires an OpenAI API key and a separately billed API account. A ChatGPT subscription does not automatically include API credits. Do not put the API key in browser code.

## Deploy from iPhone using Netlify
1. Download and unzip `niks-ai-iphone-starter.zip`.
2. Create/sign in to a GitHub account in Safari.
3. On GitHub, create a new repository named `niks-ai`.
4. Upload the unzipped project files and folders to the repository (use **Add file → Upload files**).
5. Create/sign in to Netlify in Safari and choose **Add new project → Import an existing project**.
6. Connect GitHub and select `niks-ai`.
7. Build settings: publish directory `.`; functions directory `netlify/functions`. The included `netlify.toml` should set these.
8. Deploy. Netlify will provide an HTTPS site URL.
9. In Netlify project settings, add environment variable `OPENAI_API_KEY` with your own API key. Optionally add `OPENAI_MODEL` (default is `gpt-4.1-mini`). Redeploy.
10. Open the site URL in Safari. Tap Share → Add to Home Screen → Add.

## Current limitations
- No user login or cloud-synced memory yet.
- Chat history is held in the current browser session only.
- PDF text extraction and image analysis are not connected yet.
- Calendar and email integrations require separate secure OAuth setup and permissions.
- Before public use, add authentication, rate limits, privacy policy, abuse protection and production monitoring.
