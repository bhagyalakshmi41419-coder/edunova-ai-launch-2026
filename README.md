# EduNova AI

EduNova AI is a responsive AI learning and creative workspace founded by Himakarthik Saladagu.

## Included experiences

- **NexAgents by Nexoras** — a unified agent hub with NexResearch, NexCode, NexTutor and NexBusiness, using the existing server-side AI gateway and device-local conversation history.
- **AI workspace** — multi-chat dashboard with 16 specialist modes: Study, Coding, Writing, Research, Math, Language, Document, Presentation, Creative, Data, Career, Debate, Quiz, Flashcards, Study Planner and Science Lab AI; local chat history and chat search.
- **Nova OS** — futuristic command center with an app library, quick notes, appearance preferences and shortcuts, layered on top of the existing workspace.
- **Nova Hub** — central launcher for Study Camera, Exam Simulator, Image Studio, Video Studio, Learning Universe, voice controls and offline tools.
- **Workspace preferences** — Violet, Ocean and Emerald accent themes, comfortable/large/compact reading layouts, and reduced-motion preference.
- **Conversation portability** — export chat history as JSON and import a validated backup. Imports are merged with existing chats rather than replacing them.
- **Study Camera** — upload a textbook or worksheet image and ask for an explanation.
- **Creative Studio** — image generation tries the configured primary image provider and can fall back to Cloudflare Workers AI when the AI binding and model capacity are available; video generation remains optional and requires a compatible video-provider integration.
- **Learning Universe** — study planner, flashcards, focus timer, discovery, language practice and a sandboxed Code Lab.
- **Offline tools** — device-local revision notes and procedural artwork (not an offline AI image model).
- **Installable PWA** — app manifest and service-worker caching for the app shell.

## Project structure

- `public/index.html` — responsive app shell and metadata
- `public/agents.html`, `public/nexagents.css`, `public/nexagents.js` — NexAgents hub and agent conversations
- `public/dashboard.js` — multi-chat workspace
- `public/premium.js` — Nova Hub, preferences, keyboard shortcuts and backup import/export
- `public/studio.js` — voice controls and image/video studio interface
- `public/study-camera.js` — photo-based study help
- `public/exam.js` — AI-generated practice quizzes
- `public/universe.js` — Learning Universe modules
- `public/sw.js` and `public/manifest.webmanifest` — installable PWA support
- `worker.js` — server-side AI API routes and bounded request validation
- `wrangler.jsonc` — Cloudflare Worker and static asset configuration

## Self-hosted model deployment kit

The initial EduNova Core GPU deployment kit is in `deploy/edunova-core/`. It targets Qwen3.5-4B with SGLang, uses a private localhost-only model port, and documents the Cloudflare Worker connection. The Worker disables Qwen3.5 thinking mode for ordinary direct replies and streams generated tokens to the browser.

This is deployment preparation only. No GPU host has been provisioned and no self-hosted model endpoint is configured yet. The existing chat provider remains active until the secure model endpoint is tested and connected.

## Faster chat responses

When the self-hosted inference endpoint supports OpenAI-compatible Server-Sent Events, EduNova relays generated tokens to the browser as they arrive. The workspace renders each token progressively rather than waiting for the complete answer. The chat request keeps a shorter recent context window and uses a moderate output cap to reduce unnecessary generation. The endpoint can still return a normal JSON completion if streaming is not supported.

Streaming improves perceived responsiveness, but actual time-to-first-token and total speed depend on the selected model, GPU, quantization, server load, and network latency. For best results, enable continuous batching and prefix caching in the inference server, keep the model warm, and benchmark time-to-first-token under realistic concurrency.

## EduNova Core: self-hosted model

The app-facing contract remains a single EduNova endpoint: `POST /api/chat`. The browser must never call an inference vendor directly.

The Worker now supports a self-hosted, open-weight model server as the preferred and exclusive chat engine once configured. The model server must expose an OpenAI-compatible chat-completions endpoint over HTTPS (for example, a vLLM deployment). Set these Worker variables/secrets:

- Variable: `EDUNOVA_INFERENCE_URL` — full HTTPS URL to the model server's `/v1/chat/completions` endpoint.
- Secret: `EDUNOVA_INFERENCE_KEY` — optional bearer token if the model server requires authentication.
- Variable: `EDUNOVA_MODEL` — model identifier expected by the inference server (for example, the deployed model's served name).

Until `EDUNOVA_INFERENCE_URL` is configured, the existing provider path remains available during migration so the current site is not intentionally taken offline. Once the self-hosted endpoint is configured, chat requests use EduNova Core only and do not silently switch to the legacy providers.

This code change does not provision GPU hardware, download model weights, or train a model. Those require a separately provisioned GPU host, a model selection whose licence permits the intended use, deployment of an inference server, and ongoing capacity/budget management. A single EduNova API does not mean unlimited usage or zero hosting cost. No hosted AI service can promise infinite free compute: provider quotas, model-host capacity, rate limits and operating costs apply. EduNova should show clear usage status and use a documented fair-use policy rather than advertise unlimited access.

Recommended initial deployment: a suitable instruction-tuned open-weight model served with vLLM on a GPU host. Start with a modest model and benchmark latency, context length, quality and concurrency before selecting larger hardware. Fine-tuning is a later stage after collecting consented, privacy-safe educational examples and evaluation tests.

## AI configuration

The specialist chat modes and Study Camera routes use the configured AI provider. The current compatibility path uses the OpenAI Responses API. The modes are focused instruction profiles over the configured model, not 12 separately trained models. Configure these Cloudflare Worker secrets/variables:

- Secret: `OPENAI_API_KEY` — required for AI chat, Study Camera and image generation.
- Variable (optional): `CHAT_MODEL` — defaults to `gpt-4.1-mini`.
- Variable (optional): `IMAGE_MODEL` — defaults to `gpt-image-1`.

Video generation is optional and requires:

- `VIDEO_API_URL` — HTTPS endpoint for a compatible video provider.
- `VIDEO_API_KEY` — provider credential.

## Daily media limits

- Image Studio allows up to **3 image requests per public IP address per UTC day** by default.
- Video Studio allows up to **1 video request per public IP address per UTC day** by default.
- The limits are enforced by a SQLite-backed Durable Object, not just browser storage. Change `IMAGE_DAILY_LIMIT` and `VIDEO_DAILY_LIMIT` in `wrangler.jsonc` to adjust them (the Worker clamps either value to 1–10).
- People sharing the same network may share a quota. A failed provider request may still use one attempt. Provider access, account quotas and billing still apply.

Never put API keys in browser code, public files or Git commits. API availability, model access, quotas and billing depend on the provider account. Do not promise unlimited usage.

## Data and privacy

- Dashboard conversations, preferences, revision notes, planner entries and flashcards are stored in the browser on the current device unless a feature explicitly sends content to the configured AI service.
- Chat backup files may contain conversation content. Keep them private.
- Nova Hub import validates the backup format and merges conversations; it does not create cloud accounts or cloud synchronization.
- Study Camera sends the selected image and question to the configured AI service for processing.
- Image/video generation requires configured provider access and may incur provider charges.

## Deploying with Cloudflare

1. Connect this repository to a Cloudflare Workers deployment workflow, or deploy with Wrangler.
2. Set the Worker entry point to `worker.js` and static assets directory to `public`.
3. Add the required secrets in Cloudflare Worker settings.
4. Deploy and test the homepage plus `/api/chat`, `/api/study-camera` and any configured studio endpoints.

The expected Wrangler command is `npx wrangler deploy`.

## Production-readiness checklist

Before opening the service to a large public audience:

- Add an authentication provider and persistent database if accounts and cross-device chat sync are required.
- Configure server-side rate limits, bot protection and usage/spending controls for AI endpoints.
- Add a privacy policy, terms, support contact and clear AI-provider disclosures.
- Test the app on mobile, desktop, keyboard-only navigation and supported PWA browsers.
- Monitor Worker logs, API errors, provider usage and deployment health.
- Confirm model access, billing and video-provider compatibility in the deployment environment.

The current app does not claim unlimited usage, cloud-synced accounts, or guaranteed offline AI generation.

## Troubleshooting

- `OpenAI API key is not configured`: verify `OPENAI_API_KEY` is set as a Worker secret.
- AI request errors: check the key, model access, account quota and Worker logs. Never share secret values.
- Homepage not found: verify `public/index.html` is included in the deployment.
- Image generation tries the primary image provider, then the configured Cloudflare Workers AI image model. Both services have their own quotas, availability and possible charges; if both fail, the app shows a retry message. Check Worker AI binding/model availability and provider configuration.
- Video generation unavailable: configure both video-provider settings.


## NexAgents MVP

NexAgents is an agent hub inside the workspace. Each agent uses a dedicated server-side instruction profile through the existing `POST /api/chat` gateway; they are specialized assistants, not separately trained models or autonomous background agents. NexResearch does not claim live browsing in this route. Agent conversation history is stored locally in the current browser. The feature is an MVP and still needs deployment, provider-backed testing, accessibility review and abuse/rate-limit review before public launch.
