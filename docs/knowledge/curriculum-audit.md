# Curriculum audit and coverage

December 2026 • v2 outline

The goal of this revision is a standalone curriculum in which physical computing, networks, software delivery, backend services and model computation can be taught separately and also followed as one coherent system. The ten domains and eight learning journeys remain; all 76 existing concept IDs are retained and 40 more are added. This is an outline-level audit, not a claim that every lesson has been independently source-verified.

## Domain-by-domain decisions

| Domain | Concepts (v1 → v2) | Audit decision |
| --- | --- | --- |
| Devices | 8 → 11 | Distinguish encoding, physical bit storage, peripheral reports, memory transfer and display output. Avoid representing digital data as literal zeros and ones inside hardware. |
| Software | 8 → 10 | Distinguish programming languages and source files from execution; make drivers and input delivery explicit; keep OS, program execution and remote calls separate. |
| Local networks | 7 → 10 | Separate the frame and adapter from coding, radio modulation and copper/optical media. Keep local reliability distinct from end-to-end delivery. |
| Internet | 7 → 10 | Separate router forwarding from inter-network routing; add last-mile access and transport reliability. Explain DNS traffic as traffic on a network too. |
| Web | 7 → 15 | Give the browser, HTML, CSS, JavaScript and HTTP explicit homes; separate parsing and scripts from rendering, browser isolation, connection/cache reuse and streaming. Keep cookies, credentials and app data distinct. |
| Software delivery and cloud infrastructure | 8 → 14 | Make repositories and CI/CD, build artifacts and hosting modes explicit; distinguish physical data centers, virtual machines/containers and managed compute from deployment and DNS. |
| Backend and data | 8 → 11 | Distinguish reverse proxies, cache, background work and transactions; explain why backend logic, database and authorization are separate responsibilities. |
| Security and operations | 7 → 8 | Make rate limits, quotas and admission control explicit, and retain security as a cross-cutting layer. |
| AI | 7 → 9 | Separate core numerical operations from neural architecture and model adaptation from inference. |
| LLMs | 9 → 18 | Separate model computation, application context, retrieval, tool execution, orchestration, delivery and serving. Explicitly cover embeddings, position, layers, sampling, caching, reasoning and parallel serving. |

**Result:** 116 concepts, including 105 Core and 11 Extension concepts. Every concept is referenced by at least one of the eight journeys. Scope classifies curricular priority within a domain, not the technical depth of an explanation.

## Granularity and stable IDs

Retained IDs continue to identify their original subject or its canonical core; when a broad concept is split, its more specific material lives in a new ID. This is the migration map for interpreting previous references to broad concepts, without relying on obsolete documents.

| Retained concept | Refined boundary and new canonical homes |
| --- | --- |
| DEV-05, DEV-06 | Memory hierarchy and storage overview vs physical bit storage (DEV-09); peripherals vs internal data transfer (DEV-11), OS events (SW-09) and display (DEV-10). |
| SW-01 | Programming languages and source files (SW-10) vs execution, runtimes and instructions. |
| NET-01, NET-04 | Signal overview and wireless networking vs encoding (NET-08), radio modulation (NET-09), and copper/fiber signaling (NET-10). |
| INT-01, INT-02, INT-04 | Internet access and client/server roles vs last-mile infrastructure (INT-08); forwarding vs BGP (INT-09); transport roles vs recovery and flow control (INT-10). |
| WEB-01, WEB-03, WEB-06 | URLs vs browser responsibilities (WEB-12), cache and connection reuse (WEB-11); web resource overview vs HTML (WEB-13), CSS (WEB-14), JavaScript (WEB-15) and rendering (WEB-08); API use vs isolation (WEB-09) and HTTP streaming (WEB-10). |
| BUILD-02, BUILD-03, BUILD-04, BUILD-05 | Git repository history vs repository platforms and CI/CD workflows (BUILD-14); build/test vs source-to-artifact transformation (BUILD-12); hosting abstraction vs serving static files/running a server (BUILD-13), data centers (BUILD-09), isolation (BUILD-10) and cloud service models (BUILD-11). |
| DATA-03, DATA-07, DATA-08 | Schemas vs transactions (DATA-10); cached data vs queued jobs (DATA-11); scaling vs service edge/load balancing (DATA-09). |
| OPS-01, DATA-06 | Trust and external integrations vs quantitative admission, quotas and rate limits (OPS-08). |
| AI-03, AI-04 | Training principles vs model adaptation (AI-09); neural networks vs reusable math (AI-08). |
| LLM-02, LLM-03 | Token IDs vs embeddings and position (LLM-10); attention vs repeated transformer blocks (LLM-11). |
| LLM-04, LLM-06 | Prefill/decode lifecycle vs next-token selection (LLM-12), KV cache (LLM-13), additional reasoning computation (LLM-17); serving/scheduling vs accelerator memory and parallel serving (LLM-14). |
| LLM-05, LLM-07, LLM-08 | Application context vs selection and budgets (LLM-18); retrieval vs structured tool calls (LLM-15) and agent workflow (LLM-16); LLM output handling vs reusable HTTP streaming (WEB-10). |

No existing concepts have been deleted, ID numbers reused, or domains added. Related links distinguish connections from true prerequisites. For example, a local TCP conversation does not require the reader to first study BGP, using a local database does not require a web backend, and understanding AI training does not require learning software deployment first.

## End-to-end mechanism coverage

Use this inventory to ensure future lessons preserve the important transitions across levels of abstraction. These are canonical concepts, not a prescribed chronology; a given journey only uses the transitions that matter.

| Transition or mechanism | Canonical concepts | Main journey |
| --- | --- | --- |
| Physical input → controller report → buffer and driver → OS event | DEV-06, DEV-11, DEV-04, SW-09 | J01, J07 |
| Character encoding → bytes → physical memory state → CPU instructions | DEV-02, DEV-09, DEV-03, DEV-04, DEV-05 | J01, J07 |
| Source program → runtime → process → OS and device access | SW-01, SW-02, SW-03, SW-04 | J01 |
| Browser event → state update → encoded request; body vs headers vs credentials | WEB-04, SW-06, WEB-06, WEB-02, WEB-05 | J03, J07 |
| Name lookup and cache → transport/TLS → encapsulated data or reused connection | WEB-11, INT-05, INT-04, INT-06, INT-07, INT-10 | J03, J07 |
| OS queue → adapter DMA → frame → link coding | DEV-11, NET-02, NET-05, NET-08 | J02, J07 |
| Coded bits → radio waveform/electrical signal/light → demodulation/decoded bits | NET-01, NET-09, NET-10, NET-04 | J02, J07 |
| Link delivery → gateway and address translation → access network | NET-03, NET-04, NET-06, INT-08 | J02, J07 |
| Packet forwarding → interconnection policies → long-distance infrastructure | INT-02, INT-09, INT-03 | J03, J07 |
| Edge/proxy → identity checks and limits → application instance → infrastructure | DATA-09, DATA-05, OPS-08, DATA-01, DATA-08, BUILD-09 | J05, J07 |
| Selected instructions/history/tools → context budget and formatting → token IDs | LLM-05, LLM-18, LLM-02 | J07, J08 |
| Stored model weights → accelerator memory → admission and batching | LLM-14, LLM-06, DEV-07 | J07 |
| Token IDs → embeddings and positions → attention and matrix operations → repeated layers | LLM-10, LLM-03, AI-08, LLM-11 | J07 |
| Prefill → token scores → sampling/selection → cached incremental decoding | LLM-04, LLM-12, LLM-13 | J07 |
| Optional retrieval, extra inference computation, tool execution and result feedback | LLM-07, LLM-17, LLM-15, LLM-16, LLM-09 | J07, J08 |
| Output token IDs → decoded text → HTTP events/bytes → incremental reception | LLM-08, WEB-10, INT-10, INT-06, NET-02 | J07 |
| Browser state → layout/paint/composition → display pixels → emitted or modulated light | WEB-04, WEB-08, DEV-10 | J03, J07 |
| Completion/cancellation → persistence and release of work | LLM-04, LLM-08, LLM-05, DATA-02, OPS-05 | J07 |
| Source code and files → Git commit → GitHub or another repository → build/test runner → deployable artifact → static or application host → public HTTP/DNS/TLS endpoint | SW-10, BUILD-01, BUILD-02, BUILD-03, BUILD-12, BUILD-14, BUILD-13, BUILD-05, BUILD-06 | J04 |
| Browser navigation → HTTP response → HTML/DOM → CSS styles → JavaScript → rendered interactive page | WEB-12, WEB-02, WEB-03, WEB-13, WEB-14, WEB-15, WEB-08, WEB-04 | J03 |
| Shared state and permissions → database operations and consistency → operational checks | DATA-01, DATA-02, DATA-03, DATA-05, DATA-10, OPS-01, OPS-06 | J05 |
| Model objective → training and evaluation → selection and serving | AI-01, AI-02, AI-03, AI-04, AI-06, AI-07 | J06, J08 |

## Scope and remaining decisions

The core/extension distinction keeps the teaching path optional without creating a third depth level. For foundational mechanisms, retain a comprehensible Basic explanation even when deeper specialization is optional. Do not remove whole physical transitions merely to shorten a journey: start from a familiar outcome and offer a way to inspect the mechanism.

The following are legitimate later expansion candidates, not current curriculum requirements. Add them only when a specific learner question or journey justifies them.

| Potential expansion | When to add it |
| --- | --- |
| Mobile and native apps | When a journey needs native platform lifecycle, app stores, offline sync or permissions beyond the current generic OS discussion. |
| Infrastructure as code and container orchestration | When the deployment journey needs repeatable multi-resource deployments or scaling rather than simple hosting. |
| Payments and webhooks, event-driven systems | When a journey needs reconciliation, async state changes and business rules in more depth than DATA-06 and DATA-11. |
| Data engineering | When an independent pipeline/analytics journey needs ingestion, transformation, warehouses or batch versus streaming processing. |
| Broader model training and modalities | When a route needs deeper training, speech, image or other modality-specific generation. |
| Practical labs and richer visuals | After a verified pilot establishes the right teaching depth; exercises should demonstrate specific observable mechanisms. |

The J03 pilot has now been developed with full explanations for its 31 referenced concepts, direct sources, end-to-end handoffs, DevTools observations and comprehension checks. The audit remains an outline-level baseline for the rest of the curriculum. Review the pilot before expanding other journeys; see the [editorial standards](working-guide.md).
