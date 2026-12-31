# Editorial standards and working guide

## Purpose and current phase

AI Explained helps technologically curious people, including non-specialists building products with AI, understand how modern digital systems work and make informed architecture decisions. It is not a programming course, vendor manual or encyclopedia. The complete AI chat lifecycle is a central integration journey within a broader curriculum.

The curriculum audit, mechanism recovery and editorial standard are complete at outline level. The next phase is to develop J03 as a pilot lesson before expanding J07 and the remaining journeys. Keep the existing plain reading preview; visual redesign and immersive interactions are out of scope until the owner explicitly resumes that work.

The knowledge base is independent: all content, references and teaching routes must work without any older prototype documents, code or simulations.

## Concept model

| Field | Editorial requirement |
| --- | --- |
| ID | Stable domain-prefixed identifier; never reuse an old ID for an unrelated idea. |
| Concept | Descriptive technology or mechanism name. A concept has one canonical home. |
| Basic | Explain the responsibility and mechanism in plain language; identify the input, output or concrete consequence. Use the actual technical name. |
| Advanced | Extend the same explanation with the mechanism, data representation, implementation alternatives and constraints. Explain connections instead of listing unexplained terminology. |
| Prerequisites | Smallest set of material necessary to understand the concept at outline depth; directional, acyclic, never a full learning route. |
| Scope | Core for main domain knowledge; Extension for optional depth or specialization. Either can appear in any journey. This is separate from Basic/Advanced. |
| Related | Other helpful concepts that are not requirements. Cross-links can be asymmetric; do not make a prerequisite merely because two ideas often appear together. |

Every concept must answer a distinct learner question. Split when two mechanisms have different responsibilities or can be used independently (e.g. retrieval and tool execution). Merge when two labels teach the same thing. Preserve existing IDs and document moved subtopics with a mapping to the surviving concept. Do not duplicate definitions across journeys. Only add scope when it answers a reader's question or supports a named journey.

## Curriculum outline versus lesson

The topic tables are a concise, structured inventory. They are not finished lessons. A source-lead list is a set of candidate readings, not an assertion that every statement is verified. For the pilot, expand only the relevant concepts to the following lesson standard; use the existing IDs and decide how to store longer explanations without duplicating definitions.

### Lesson structure

1. **Name and learning outcome:** a specific question the reader can answer afterwards.
2. **Basic:** what it does; why it exists; what goes in and comes out; a concrete example. Prefer two or three well-connected ideas over a long list.
3. **Advanced:** how it works, with real mechanisms, data structures, constraints and relevant alternatives. Teach unfamiliar vocabulary at the point it is needed or link to its canonical concept.
4. **System boundaries:** which component owns the data and performs the work; which steps are optional, repeated or parallel; what could go wrong. Include only boundaries that matter to the concept.
5. **Understanding check:** a short prediction, comparison or explanation rather than memorization. A practical observation is optional where it reveals an actual mechanism.
6. **Sources:** stable authoritative sources tied to the relevant claims; separate general principles from particular implementations and illustrative examples.
7. **Relationships:** direct prerequisites, useful related concepts and the journeys in which the concept is used. Derive journey references from the journey outlines rather than creating duplicate lists to maintain.

### Sample outline-to-lesson expansion

DNS (INT-05) is a useful pilot example of the expected structure, not a complete lesson.

- **Outcome:** explain why a domain name, IP address and hosting account are different.
- **Basic:** A user-friendly domain name identifies a service by name. A DNS resolver obtains records that tell a client where to reach it, when a lookup is needed. Changing the records can change which server a client reaches without changing the domain name.
- **Advanced:** A recursive resolver uses cached results or follows delegation to an authoritative server. A and AAAA records can supply IP addresses; other records have different purposes. A TTL governs how long a cached answer can be retained; existing connections and caches can make behavior differ across clients.
- **Boundary:** DNS resolves names, while transport and TLS connect to and protect communication with the service. DNS does not host the website. A lookup itself uses a network path.
- **Check:** If you change hosting but retain the domain, what changes? Why might two visitors briefly see different results?
- **Evidence plan:** use DNS standards and authoritative documentation for records, referrals and caching; distinguish the generic mechanism from any particular browser or provider.
- **Related:** INT-06, WEB-11, BUILD-06. Used in J03, J04 and J07.

## Journey standard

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

Review a small batch of concepts and their journey steps at a time. First use the [curriculum audit](curriculum-audit.md) to resolve boundary questions. Develop and source-check the relevant lessons; then test the pilot by asking readers to trace an actual page load and diagnose a failure. Only once the format is useful, reuse it across other journeys.

Keep Markdown as the source of truth in this directory. Regenerate the standalone reading preview with `node scripts/knowledge.js`; run `node scripts/knowledge.js --check` and `node --test`. Work directly on main, verify the remote result, do not open PRs, and keep the preview independent of any previous application. No ChatGPT Site.

## Open decisions for later

- Whether first-time users start with one recommended route or choose a question immediately.
- Whether to add optional hands-on labs (browser DevTools, a local static site, Git, an API or a tokenization experiment) after the pilot.
- Whether one recurring fictional business example is sufficient or separate examples better reflect each journey.
- How much non-web, infrastructure and non-LLM material merits a distinct future journey rather than an extension concept.
