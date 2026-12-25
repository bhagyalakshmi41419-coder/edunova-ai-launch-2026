# EduNova AI — Complete starter package

A static, responsive AI chat website with a Cloudflare Worker backend and Gemini API connection.

## Included files

- `public/index.html` — complete responsive website and chat interface
- `worker.js` — secure server-side Gemini API integration
- `wrangler.jsonc` — Cloudflare Worker and static asset configuration

## Before deploying

1. Create a **new private backup** of your current GitHub repository or download its current files.
2. In your GitHub repository, upload this package's files while keeping the folder structure:
   - `public/index.html`
   - `worker.js`
   - `wrangler.jsonc`
3. In Cloudflare, open the `edunova-ai-v2` Worker and add a secret:
   - Name: `GEMINI_API_KEY`
   - Value: your replacement Gemini API key
4. Never put the API key in `index.html`, `worker.js`, `wrangler.jsonc`, or GitHub.
5. Deploy using the repository's configured Cloudflare build/deploy process.

## Expected deployment settings

- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Worker entry point: `worker.js`
- Static assets directory: `public`

## Important

- This package does not contain an API key.
- Use a newly generated key if an earlier key was pasted into a chat or committed to a repository. Revoke the exposed key.
- API availability, quotas, model access, and billing depend on the Google AI account. Do not promise unlimited usage.
- The chat history is stored only in the current browser's local storage. It is not a cloud account or cross-device sync.
- Before sharing the site publicly, add authentication, abuse protection/rate limits, privacy information, and usage controls. A public API endpoint can otherwise be abused and consume quota.
- Account age and billing requirements may apply; have a parent/guardian help with any account or billing setup where required.

## Troubleshooting

- `AI service is not configured`: confirm the Cloudflare secret is named exactly `GEMINI_API_KEY`.
- `AI provider could not complete the request`: check that the key is active, the selected model is available to the account, and quota is available.
- `404` at the homepage: confirm `public/index.html` was uploaded and the deployment completed.
- `500` or `502` at `/api/chat`: inspect Cloudflare Worker logs, but never share secret values.
