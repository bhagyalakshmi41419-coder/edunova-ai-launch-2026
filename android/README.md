# EduNova AI — Android release

This folder contains the Android packaging plan for the existing EduNova AI PWA.

## Chosen packaging route

Use Google's Bubblewrap CLI to generate a Trusted Web Activity (TWA). This reuses the deployed website and existing API; it is not a second AI backend.

## Release identity

- App name: EduNova AI
- Launcher name: EduNova
- Android application ID: `ai.edunova.mobile` (confirm availability before first Play release; changing it later creates a different app)
- Website: https://edunova-ai-launch-2026.bhagyalakshmi41419.workers.dev/
- Web manifest: https://edunova-ai-launch-2026.bhagyalakshmi41419.workers.dev/manifest.webmanifest
- Founder credit in website: Himakarthik Saladagu

## Build gate

Do not build or publish until the live website and manifest are reachable over HTTPS and pass Bubblewrap validation. The public-site check from the assistant's environment did not complete, so this gate is intentionally explicit.

On a computer with Node.js 18+:

```bash
npm install --global @bubblewrap/cli
bubblewrap validate --url=https://edunova-ai-launch-2026.bhagyalakshmi41419.workers.dev/
bubblewrap init --manifest=https://edunova-ai-launch-2026.bhagyalakshmi41419.workers.dev/manifest.webmanifest --directory=.
bubblewrap build
```

Bubblewrap's first-run setup installs/configures the Android build dependencies. During initialization, confirm the app identity and create a signing key. Keep the keystore and its passwords private and backed up; never commit them to GitHub.

Expected build outputs:
- `app-release-signed.apk` — device testing
- `app-release-bundle.aab` — Google Play upload

## Required domain verification

After the signing certificate is created, generate the Digital Asset Links file:

```bash
bubblewrap fingerprint generateAssetLinks --output=./twa-manifest.json
```

Publish the generated JSON at:

```
https://edunova-ai-launch-2026.bhagyalakshmi41419.workers.dev/.well-known/assetlinks.json
```

Then validate the TWA again. Do not invent a certificate fingerprint or publish a placeholder assetlinks file.

## Before Google Play submission

- Test the signed APK on real Android devices.
- Verify the app opens in full-screen TWA mode (Digital Asset Links must validate).
- Verify offline shell behavior and clearly explain that AI chat needs internet; the current offline study notes and procedural art tools do not make the GPT chat offline.
- Prepare screenshots, app description, privacy policy, content rating, and Data safety declarations based on actual app behavior.
- An eligible adult account holder must complete Play Console registration and publishing for this teen founder.

## Official build documentation

- Bubblewrap CLI: https://github.com/GoogleChromeLabs/bubblewrap
- Trusted Web Activity overview: https://developer.chrome.com/docs/android/trusted-web-activity/
