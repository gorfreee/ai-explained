# Product direction

## Current direction (December 2026)

The project is in a documentation-first phase. The owner wants to park visual and interaction design while developing a reusable, concise knowledge base for a broader audience: technologically curious people, including non-specialists building businesses or software with AI. The scope expands from one AI-chat request to devices, operating systems, networking, the internet, the web, software delivery, backend and data systems, security/operations, AI foundations and LLM systems.

Basic and Advanced remain two depths of the same concepts. Organize canonical concepts and prerequisites separately from the ordered journeys that reuse them. Retain the original AI-chat lifecycle as a central integration journey. Do not redesign, remove or extend the legacy visual website until the owner explicitly resumes that phase.

See the [new knowledge base](knowledge/README.md), [journeys](knowledge/journeys.md) and [working guide](knowledge/working-guide.md) for the provisional information architecture. A separately generated plain reading preview may be served from the existing GitHub Pages site to make the documentation easier to review.

---

## Previous direction — parked prototype

The following is retained as historical design and coverage guidance. It describes the earlier narrower visual experience, not the current curriculum's scope.

### What the visitor should be able to explain

Someone clicks Send in an AI chat. By the time the reply appears, the visitor should be able to follow the evidence from the first input event to the rendered pixels. At any point they should be able to answer three questions. What represents my message now? Which component can see or change it? What has to happen next?

Start with technologically curious readers. Keep the scope on the lifecycle of one message. Introduce pieces of networking, computing and machine learning where they help explain that journey. Leave a general AI encyclopedia, training curriculum and vendor comparisons outside this scope.

### Stable design goals

- Offer Basic and Advanced throughout. Give readers a visual overview with zoom and expandable chapters as well as a continuous reading view. Carry the selected step and experiment choices between views.
- Build a continuous experience. Scrolling should cause a visible change of scale, viewpoint or representation that reveals a mechanism. A reader should be able to go backwards, pause and inspect the same moment.
- Keep chapter navigation visible at the top. Make arbitrary jumps and returning to an earlier step easy on both a phone and a desktop. Preserve the current step and choices when changing depth.
- Give even the shortest path real technical substance. Name the technology and explain the job it performs in plain language. Advanced explanations should connect mechanisms and expose data structures, protocol details, constraints or implementation alternatives.
- Connect the physical world and software. Show the hardware where it matters, then make the invisible event, frame, token, vector or stream legible. Prefer a working, annotated experiment over a static paragraph describing a process.
- Reward a change of input with an observable consequence. A reader who removes a tool or loses chat history should be able to notice the downstream difference.
- Keep the interface quiet. Prioritize readable typography, spatial continuity and a clear visual focal point. Respect reduced motion, native scrolling, touch and keyboard use. Avoid heavy assets that delay the first useful frame.

Start with the question already typed. Use descriptive educational titles. Show how each representation is produced at least once, then refer back to that mechanism when it recurs. Keep the click report separate from the text buffer, and distinguish encoded characters from encrypted link traffic.

### Coverage to preserve

1. **Device.** Mechanical input, firmware, HID, USB controller, RAM, CPU interrupts, OS, Chrome event targeting, JavaScript, the user-visible message and Fetch. Distinguish the HTTP body, headers, session credentials and conversation identifier.
2. **Browser and network protocols.** Connection reuse, DNS cache and resolver, HTTPS, encapsulation, retransmission and ordering.
3. **Local network.** Adapter queues, antenna and modulation, Wi-Fi, access point, gateway, address translation, broadband access and ISP.
4. **Internet.** IP forwarding, inter-network routing, fiber, TCP or QUIC, TLS, HTTPS, packet loss and ordering. Show the difference between a new and an existing connection.
5. **Service.** Edge termination, identity, authorization, limits, possible safety checks, load balancing, physical infrastructure and application orchestration.
6. **Context.** System and developer messages, history, user input, tool definitions, optional retrieval, context budgets, chat templates and tokenization. Make the boundary between the service and the model explicit.
7. **Inference.** Scheduling, batching, accelerators, embeddings, prefill, attention, the cache, next-token scores, sampling and repeated decoding.
8. **Tools.** Optional structured calls, permission checks, execution outside the model, results re-entering context and the possible extra inference pass.
9. **Response.** Stop conditions, text decoding, stream framing, buffering, network return, incremental rendering, cancellation and possible conversation persistence.

### Evidence and honesty

Use standards for protocols, authoritative implementation documentation for specific systems and primary papers for model mechanisms. Link them at the relevant step. Name assumptions and distinguish common patterns, optional paths and vendor examples. An API example does not document a private chat product. Do not claim to know proprietary prompts, model dimensions, private network routes or internal safety order.

### Current experiment, open to revision

The 53-stop sequence, Chrome on a desktop, a weather question, dark macro imagery and a lime signal are design proposals. Keep or change them based on comprehension and experience. A useful evaluation asks a reader to explain why an on-screen bubble can precede server receipt, how a cookie differs from a system message, why a fresh weather reading needs a source, and why text may appear before generation finishes.
