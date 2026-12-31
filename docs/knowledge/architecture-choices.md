# Architecture choices for a small business

The objective is to understand **which components the product actually needs**, not to recommend one stack. The website/application distinction is about behavior, not visual sophistication.

## Four illustrative starting architectures

| Approach | What you own or manage | What the provider may handle | Database? | Appropriate examples |
| --- | --- | --- | --- | --- |
| Managed site builder | Content, branding, domain settings, account and configuration | Editor, build/publishing, hosting, updates, certificates and supported features | Often hidden behind the service; no self-managed DB required | Portfolio, business information, basic shop or booking using built-in features |
| Custom static website | Source repo, optional build, deploy settings, content and dependencies | Static file hosting, CDN, TLS and possibly automated build/deploy | Not necessarily; content can be files, or forms can use a separate service | Documentation, blog, landing page, public event catalog published from files |
| Custom frontend with managed backend | Frontend code, data model, permissions and integration configuration | Database hosting, identity, object storage, serverless functions or similar, depending on platform | Usually if shared persistent state is needed | Customer portal, task tracker, simple subscription app |
| Custom application/backend | Frontend and server code, data model, deployment and operational decisions | Cloud resources and whatever managed services are selected | Often; could be managed relational, document or other storage | Complex rules, integrations, background jobs, multi-tenant SaaS |

These are composable patterns. A static frontend can use an API, a site builder can use a third-party service, and a custom backend can run on a managed app platform. Examples are illustrative, not verified claims about current provider plans or prices.

## A decision sequence

1. **What must the app do?** Public information and simple interaction can often be static. Server-side logic becomes useful when the browser must not be trusted to enforce a rule or keep a secret.
2. **Does state need to survive across sessions or devices?** Local storage can remember a local preference; shared accounts and authoritative data generally need durable server-side storage or an external service.
3. **Who needs access to what?** Authentication is identity; authorization is permission. Decide where enforcement happens and how ownership is represented.
4. **How is the app released?** Identify source of truth, build/test steps, host, production configuration, deployment trigger and rollback.
5. **How will people reach it?** Domain registration, DNS, certificates and hosting have related but separate responsibilities. You can buy them from different providers.
6. **What are the external dependencies?** Payment, identity, email, AI, analytics and file storage may be outsourced. Understand credentials, callbacks, costs and failures.
7. **What is the simplest reliable architecture today?** Do not add a database, microservices, Kubernetes, several environments or a model unless there is a concrete need. Do not omit necessary backups, permission checks or test boundaries merely to simplify.

## Running example: a fictional appointment-booking business

| Product milestone | Minimum new capability | What to revisit |
| --- | --- | --- |
| Show company details and opening hours | Public pages and deployment | Domain, navigation, accessibility |
| Accept contact inquiries | A managed form/email service or backend endpoint | Validation, spam controls, data retention |
| Publish editable appointment slots | Durable shared state or managed booking service | Data ownership, scheduling rules, avoiding conflicting updates |
| Sign in and manage private appointments | Identity and server-enforced authorization | Session and tenant/ownership boundaries, database constraints |
| Accept payments | Trusted payment provider and verified event handling | Idempotency, reconciliation, secrets, access rules |
| Add AI-generated email summaries | Model API or model hosting and a bounded feature | Evaluation, data handling, prompt injection, quotas and cost |

Concept anchors: BUILD-02 through BUILD-07; WEB-06; DATA-01 through DATA-08; OPS-01 through OPS-07; AI-07; LLM-05 through LLM-09. Follow J04 and J05 in the [journeys](journeys.md) for the corresponding causal flows.
