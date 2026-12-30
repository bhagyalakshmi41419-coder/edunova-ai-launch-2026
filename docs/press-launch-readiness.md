# Nexoras press-launch readiness (internal draft)

Status: NOT APPROVED FOR PUBLIC RELEASE

This document is an internal preparation checklist. Nexoras is currently a proposed technology brand / student-led project, not a verified incorporated company. Do not describe it as a registered company, claim a record, announce a public launch, or publish founder identifying details until the relevant facts and permissions have been checked.

## Product facts currently supported by the repository

- NexAgents is an MVP interface integrated into the existing EduNova AI workspace.
- The first four specialist modes are NexResearch, NexCode, NexTutor and NexBusiness.
- The agents use instruction profiles over the existing server-side AI gateway. They are not separately trained foundation models or autonomous background agents.
- NexResearch in this interface does not claim live web browsing or automatic citations.
- Conversations are stored in the browser's local storage on the current device.
- AI prompts are sent to the configured provider through the server-side gateway.
- GitHub Actions has previously passed JavaScript syntax and configuration checks. The latest staging deployment and final integration checks must be reviewed before any launch statement.
- No claim of public availability, user count, performance, revenue, company incorporation, or youngest-founder record is approved by this document.

## Release gates

### Product and engineering
- [ ] Latest quality workflow passes on the exact release commit.
- [ ] Isolated staging deployment succeeds and the staging URL is recorded.
- [ ] Homepage, agent hub, mobile layout and navigation work on desktop and mobile.
- [ ] All four agents return correct, safe responses through the configured provider.
- [ ] Rate limiting, origin checks, error handling and usage controls are verified.
- [ ] No secrets are present in Git history, browser code, build logs or public assets.
- [ ] Accessibility, browser compatibility and basic performance checks are completed.
- [ ] Production deployment is reviewed and explicitly approved by the adult account owner.

### Privacy, safety and operations
- [ ] A qualified adult reviews the privacy notice, terms, support and account/data deletion wording.
- [ ] The privacy notice explains browser-local chat storage, AI-provider processing and IP-based rate limiting.
- [ ] AI provider, retention, billing and usage disclosures are accurate.
- [ ] A support contact and incident-response owner are established.
- [ ] User feedback and a way to report unsafe or incorrect output are available.
- [ ] No personal information about a minor founder, school, home or family is published without informed parent/guardian approval.

### Founder and public claims
- [ ] Parent/guardian reviews and approves the press material and public disclosure.
- [ ] The founder's preferred public name, age disclosure and biography are confirmed by the founder and guardian.
- [ ] Any award, record or "youngest founder" claim is checked directly with the record-issuing organization and supported by evidence.
- [ ] Legal status is stated accurately: project/brand versus incorporated entity.
- [ ] All screenshots, logos, testimonials and metrics are authentic and permission-cleared.

## Go / no-go rule

A press announcement is NO-GO until all applicable gates above are completed, the adult reviewer approves the final copy, and the exact production build is verified. A successful syntax workflow alone is not launch approval.
