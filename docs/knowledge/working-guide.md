# Editorial standards and working guide

## Purpose and current phase

AI Explained helps technologically curious people, including non-specialists building products with AI, understand how modern digital systems work and make informed architecture decisions. It is not a programming course, vendor manual or encyclopedia. The complete AI chat lifecycle is a central integration journey within a broader curriculum.

J03 is the first developed pilot, with its 31 referenced concepts expanded in the catalog. Review the pilot before expanding J04, J07 and the remaining journeys. Keep the existing plain reading preview; visual redesign and immersive interactions are out of scope until the owner explicitly resumes that work.

The knowledge base is independent: all content, references and teaching routes must work without any older prototype documents, code or simulations.

## Simple concept format

Keep one row per concept in its topic Markdown file. The existing ID, name, prerequisites, scope and related links stay stable. The teaching content has just four fields:

| Field | What to write |
| --- | --- |
| Basic | What it is, why it is used, what happens and a concrete example when useful. Write for a non-specialist. |
| Advanced | Extend Basic with the real mechanism, important boundaries, alternatives or limitations. Define unfamiliar terms rather than pile them up. |
| Check | One short question or prediction with a concise answer. Test understanding, not memorization. |
| Sources | One or more direct links to the authoritative documentation or standards reviewed for the explanation. |

Use a few clear sentences at each depth; add detail only if it helps the reader. Include examples, inputs/outputs, boundary caveats and common misconceptions inside Basic or Advanced rather than creating separate mandatory fields. There is no separate lesson file, duplicated definition, status database or approval workflow.

The existing catalog is the source of truth. An outline has Basic and Advanced plus `—` in Check and Sources; a developed concept has both Check and Sources filled in after reviewing the explanation. A source-lead note below a topic is a research starting point for the remaining outlines, not evidence that they have all been verified. The pilot's source review was conducted on 31 December 2026. For a version-sensitive claim link the specific version or section and record the date if relevant.

For an example, see INT-05 (DNS) and WEB-02 (HTTP). Reuse existing concepts across journeys. Add a new ID only for a genuinely distinct idea, never reuse an old ID, and keep prerequisites directional, minimal and acyclic. Related references link useful non-required background. Core/Extension scope is independent of Basic/Advanced depth.

## Journey standard

For a developed journey, retain the short route table as the overview and canonical concept references. Then give each step a matching heading, a Basic paragraph, an optional Advanced paragraph and a short handoff identifying the owner, information representation and important failure case. Finish with a practical observation (when useful) and comprehension questions with answers. J03 is the model; do not require new infrastructure or visuals.

- Specify the starting state, end state and educational outcome, not only a topic list.
- Each step must have a meaningful causal event and canonical concept references. A step can introduce several concepts if they cooperate to produce one outcome.
- Keep one causal route for both depths. Introductory readers see the mechanism and handoff; advanced readers can inspect the same moment at greater depth.
- At boundaries, identify the representation (event, byte, frame, packet, resource, token, vector, record, pixel), responsible component and next action. Follow relevant data and control flow separately.
- Label branches and implementation choices. Do not force DNS/handshakes on reused connections, a database on static sites, a tool call on every AI request or universal ordering of checks and scheduling.
- Finish with a meaningful comprehension check; note alternative paths and failure cases where appropriate.
- A journey is ready to expand when its concept references are complete and required background is available locally or is introduced through a preceding step.

## Evidence and accuracy standard

For the outline, separate established principles from candidate details, illustrative examples and unverified assumptions. When expanding lessons, actively verify claims against sources at the appropriate level:

| Claim type | Preferred evidence |
| --- | --- |
| Physical devices and signals | Architecture texts, technical standards and vendor engineering documentation for the specific hardware example |
| Networking and web protocols | Current applicable RFCs, web standards and browser engineering or platform documentation |
| Software and cloud | OS/runtime docs, actual tool or provider documentation for version-specific behavior; avoid treating examples as universal |
| Databases, security and operations | Database docs, recognized engineering/security standards and documented failure behavior |
| AI model architecture and serving | Primary research, model or framework documentation, documented public API contracts and reproducible explanations |

Use direct source links, not references to deprecated project material. For concrete claims, record the relevant section, publication/version and verification date where needed. A source lead does not count as verification until reviewed. State where a claim is implementation-specific, optional, illustrative or unknown. Avoid unsupported prices, capabilities, proprietary prompts, model dimensions, private network routes or internal safety ordering. An API example does not document the private implementation of a consumer chat product.

## Quality gate for lesson publication

- Completeness: input, output, responsibility, meaningful failure or alternative where relevant.
- Accuracy: authoritative evidence for non-obvious claims; all examples and caveats remain visible.
- Comprehension: readable Basic; Advanced actually explains a mechanism and bridges unfamiliar terminology.
- Architecture: concepts have one canonical home; IDs remain stable; prerequisite edges are necessary, and other connections are marked Related.
- Journey coherence: all anchors exist, ordered flow reflects real dependencies, and skipped or overlapping steps are explicitly identified.
- Scope: no private internals presented as facts, no unnecessary vendor-specific detail, no unrequested visual redesign.

## Working process

Review a small batch of concepts and their journey steps at a time. First use the [curriculum audit](curriculum-audit.md) to resolve boundary questions. Develop and source-check the relevant lessons; then test the pilot by asking readers to trace an actual page load and diagnose a failure. Review the J03 pilot with the project owner before expanding other journeys. Reuse its simple format rather than introducing new schemas.

Keep Markdown as the source of truth in this directory. Regenerate the standalone reading preview with `node scripts/knowledge.js`; run `node scripts/knowledge.js --check` and `node --test`. Work directly on main, verify the remote result, do not open PRs, and keep the preview independent of any previous application. No ChatGPT Site.

## Open decisions for later

- Whether first-time users start with one recommended route or choose a question immediately.
- Whether to add further optional hands-on labs (a local static site, Git, an API or a tokenization experiment) after reviewing the J03 DevTools walkthrough.
- Whether one recurring fictional business example is sufficient or separate examples better reflect each journey.
- How much non-web, infrastructure and non-LLM material merits a distinct future journey rather than an extension concept.
