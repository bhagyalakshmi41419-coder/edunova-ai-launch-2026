# EduNova AI

EduNova AI is a responsive learning workspace with an AI tutor, multi-chat dashboard, study tools, voice input/output, image-generation integration, and optional video-provider integration.

Founded by Himakarthik Saladagu.

## Project structure

- `public/index.html` — responsive home page and app shell
- `public/dashboard.js` — multi-chat workspace and local chat history
- `public/studio.js` — voice controls and image/video studio interface
- `public/study-camera.js` — photo-based study help
- `public/exam.js` and `public/universe.js` — additional learning features
- `public/manifest.webmanifest` and `public/sw.js` — installable PWA and offline asset caching
- `worker.js` — server-side AI API routes
- `wrangler.jsonc` — Cloudflare Worker and static asset configuration

## AI configuration

The chat and Study Camera routes use the OpenAI Responses API. Configure these Cloudflare Worker secrets/variables:

- Secret: `OPENAI_API_KEY` — required for AI chat, Study Camera, and image generation.
- Variable (optional): `CHAT_MODEL` — defaults to `gpt-4.1-mini`.
- Variable (optional): `IMAGE_MODEL` — defaults to `gpt-image-1`.

Video generation is optional and requires:

- `VIDEO_API_URL` — HTTPS endpoint for a compatible video provider.
- `VIDEO_API_KEY` — provider credential.

Never put API keys in browser code, public files, or Git commits. API availability, model access, quotas, and billing depend on the provider account. Do not promise unlimited usage.

## Deploying with Cloudflare

1. Connect this repository to the Cloudflare Workers deployment workflow, or deploy with Wrangler.
2. Set the Worker entry point to `worker.js` and static assets directory to `public`.
3. Add the required secrets in the Cloudflare Worker settings.
4. Deploy and test the homepage plus `/api/chat`, Study Camera, and any configured studio endpoints.

The expected Wrangler command is `npx wrangler deploy`.

## Important product notes

- Chat history and the dashboard's chat backups are stored/handled in the browser on the current device. Export a JSON backup from the dashboard before clearing browser data.
- The offline art maker creates procedural artwork locally; it is not an offline AI image model.
- Video generation remains unavailable until a compatible provider is configured.
- Before opening the service to a large public audience, add authentication or abuse protection, server-side rate limits, usage controls, and a clear privacy policy. A public unauthenticated AI endpoint can be abused and incur API costs.
- Account age and billing requirements may apply. Have a parent or guardian help with account or billing setup where required.

## Troubleshooting

- `AI service is not configured`: verify that `OPENAI_API_KEY` is set as a Worker secret.
- AI request errors: check the key, model access, account quota, and Worker logs. Never share secret values.
- Homepage not found: verify `public/index.html` is included in the deployment.
- Image generation errors: check image model access and billing.
- Video generation unavailable: configure both video-provider settings.
