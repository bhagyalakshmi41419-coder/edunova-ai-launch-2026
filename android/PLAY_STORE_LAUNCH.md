# EduNova AI — Google Play launch preparation

## Android packaging choice

EduNova already ships as an installable Progressive Web App (PWA). This launch package uses a Trusted Web Activity (TWA), which opens the existing HTTPS EduNova experience in a full-screen Android app shell. It avoids maintaining a separate copy of the chat UI and keeps website updates in sync with the app.

- App name: EduNova AI
- Launcher name: EduNova
- Proposed Android application ID: `com.edunova.ai`
- Website origin: `https://edunova-ai-launch-2026.bhagyalakshmi41419.workers.dev`
- Web manifest: `/manifest.webmanifest`
- Display mode: standalone
- Proposed category: Education

## What is prepared

- Existing PWA manifest and service worker are the app foundation.
- TWA configuration is in `android/twa-manifest.json`.
- Proposed package ID and branding are set.
- The existing website remains the app's content and backend.

## Required before a Play Store release

1. A parent/guardian or other eligible adult must own and manage the Google Play developer account if the app publisher is under 18. Do not enter a false age or identity.
2. The account owner must complete Google Play identity and developer verification and any applicable registration requirements.
3. Generate a signed Android App Bundle (AAB) using Bubblewrap/Android tooling on a trusted computer. Keep the upload keystore and passwords private and backed up; never commit them to GitHub or send them in chat.
4. Add the Digital Asset Links file at `/.well-known/assetlinks.json` using the exact SHA-256 fingerprint of the release signing certificate. This must be done after signing. Until this is configured, the TWA may show browser UI.
5. Prepare store listing assets: app icon, feature graphic, phone screenshots, short/full descriptions, contact email, privacy policy URL, and support URL.
6. Complete the Play Console Data safety form, content rating questionnaire, target audience declaration, ads declaration, app access instructions (if sign-in is required), and app content declarations accurately.
7. Test the signed release on real Android devices, including login, chat, navigation, offline/error states, accessibility, and external links.
8. Upload the AAB to an internal testing track first, fix review/pre-launch report issues, then submit for review.

## Important publication limits

- A GitHub commit or website deployment does not publish an Android app to Google Play.
- Google Play review and account verification are controlled by Google; same-day approval cannot be guaranteed.
- Play Console developer registration may involve a fee and identity checks. Do not make payments without the account holder/guardian reviewing them.
- Do not claim AI features work unless the live service has been tested. AI usage can have provider limits and hosting costs.

## Build outline (adult account owner / release operator)

Install current Node.js, Java LTS, Android SDK command-line tools, and Bubblewrap. From the repository root:

```bash
npm install -g @bubblewrap/cli
bubblewrap doctor
bubblewrap init --manifest=https://edunova-ai-launch-2026.bhagyalakshmi41419.workers.dev/manifest.webmanifest
```

Review the generated TWA settings against `android/twa-manifest.json`, then build and sign the release AAB using the Bubblewrap prompts. Do not commit signing files or secrets.

After signing, obtain the SHA-256 certificate fingerprint and publish the corresponding Digital Asset Links JSON at:

`https://edunova-ai-launch-2026.bhagyalakshmi41419.workers.dev/.well-known/assetlinks.json`

Then verify the association with Google's Digital Asset Links checker and test the release build before uploading it to Play Console.

## Current status

**Prepared:** PWA foundation, TWA package identity, app branding, launch checklist.

**Not yet completed:** signed AAB, signing-certificate fingerprint, Digital Asset Links verification, Play Console listing, developer account verification, testing, and Google's review. Therefore this repository is not yet a published Play Store app.
