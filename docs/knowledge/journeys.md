# Learning journeys

A journey is a question, a starting state, an ordered sequence through existing concepts, and a useful destination. It is an outline for a future lesson, not a second copy of the knowledge base. Both depths follow the same causal path: Basic explains responsibilities and handoffs, while Advanced reveals mechanisms and alternatives. Extension concepts are optional where a reader needs additional detail. The steps describe one plausible path; real operations can overlap, be cached, or vary by implementation.

## Suggested starting routes

| Reader | Suggested journeys |
| --- | --- |
| Curious non-technical reader | J01, J02, J03, then J07 |
| Founder building a website | J03, J04, then J05 if the product needs accounts, shared data or trusted logic |
| Founder building an AI product | J04 or J05, J06, J07, J08 |
| Technically experienced reader | Start at any journey, select Advanced and fill gaps from prerequisites |

These routes are choices, not a mandatory linear course.

## J01 · What happens inside my device?

**Start:** a device with a locally installed application and a stored file. **End:** the app processes input and updates the display without the internet.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Identify CPU, working memory, storage, buses, input/output and power. | DEV-01, DEV-05, DEV-11 |
| 2 | Trace a character from an encoding into bytes and see how a physical memory cell can represent a bit. | DEV-02, DEV-09, DEV-03 |
| 3 | The OS loads program code and file resources into memory, creates a process and schedules its instructions. | SW-10, SW-01, SW-02, SW-03, SW-04, DEV-04 |
| 4 | A peripheral controller converts a press into a report; a device interface and driver deliver an event to the target program. | DEV-06, DEV-11, SW-09 |
| 5 | The app handles the event, modifies its data and prepares output; the work may use a CPU or accelerator depending on the operation. | SW-06, DEV-04, DEV-07 |
| 6 | A display engine reads the produced image and drives the panel to create visible pixels. | DEV-10 |
| 7 | Compare a memory, storage or processing bottleneck and distinguish latency from throughput. | DEV-08 |

**Check:** how are the bits in a typed character different from the bits in a button report? Why are RAM and SSD capacity different? Advanced: trace DMA, interrupts, memory hierarchy and program execution.

## J02 · How do two devices communicate?

**Start:** two devices on a local network. **End:** an application message is recovered by the other device without needing internet access.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | An app serializes information into bytes and uses an OS communication interface or socket to send it. | DEV-02, SW-06, SW-07, INT-04 |
| 2 | The machine decides whether the destination is local and selects the interface and next hop. | NET-05, NET-06 |
| 3 | Transport and IP prepare the data; driver queues and NIC buffers support local frame transmission. | INT-07, NET-02, DEV-11 |
| 4 | The link maps bits to symbols; optional coding and error protection prepare them for the transmission medium. | NET-01, NET-08 |
| 5 | On Wi-Fi, radio circuits modulate the signal and the receiving antenna and circuitry recover symbols. On copper or fiber the physical quantity and receiver differ. | NET-09, NET-10, NET-04 |
| 6 | The access point or switch handles local delivery; a link-level acknowledgment, when used, covers that hop only. | NET-03, NET-04 |
| 7 | The receiving NIC makes recovered bytes available to its OS; transport may recover missing data and the destination application interprets the message. | NET-02, INT-04, INT-10, SW-06, SW-07 |
| 8 | Compare local delivery with forwarding to a gateway, or a congested and lossy link. | NET-06, NET-07, INT-01 |

**Check:** why can the two devices exchange information when the internet connection is down? Advanced: follow separately a signal, link frame, IP packet and transport stream.

## J03 · What happens when I open a website?

**Start:** a connected device; enter a URL in a browser such as Chrome, Firefox or Safari. **End:** the page is visible and responds to interaction. The complementary J04 explains how the code and files reached the server in the first place.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | The browser application parses the URL, checks cached resources and connections, and resolves the hostname through DNS when needed. | WEB-12, WEB-01, WEB-11, INT-05 |
| 2 | Local networking, a gateway and the access link to an ISP carry DNS and application traffic. Internet routers forward IP packets between networks; interconnection policies shape possible paths. | NET-02, NET-05, NET-06, INT-08, INT-02, INT-09, INT-03 |
| 3 | Establish or reuse a transport connection; a new HTTPS connection negotiates protected communication. | INT-04, INT-06, INT-07, INT-10 |
| 4 | The browser sends an HTTP request with a method, URL target and headers. An edge cache, proxy or origin receives it; a web server serves a published file or runs application logic to produce a response. | WEB-02, BUILD-13, BUILD-04, BUILD-06, DATA-09 |
| 5 | The browser receives the HTTP status, headers and body. For an HTML document it parses the markup into a DOM tree and discovers linked styles, scripts, images and other resources; it may request them separately via HTTP. | WEB-02, WEB-03, WEB-13 |
| 6 | The browser parses CSS and calculates styles such as fonts and responsive layout, subject to the cascade. | WEB-14, WEB-08 |
| 7 | A JavaScript engine executes the page's scripts when scheduled. They may change DOM nodes, create interface state, register event handlers or request API data. Script execution and resource parsing may interleave. | WEB-15, WEB-04, WEB-06 |
| 8 | The browser engine lays out the document, paints and composes a frame. The device display turns pixel values into visible light; further updates may produce new frames. | WEB-08, DEV-10 |
| 9 | A click can trigger local state changes or cause code to call an API. Browser origins and isolation constrain what the page can access. | WEB-04, WEB-06, WEB-09 |
| 10 | A returning visit may reuse cookies, local storage, cached resources and connections; shared saved state may still require a backend. | WEB-05, WEB-11, DATA-02 |

DNS needs an actual network path; connection setup, resource requests, JavaScript execution and rendering may overlap, and not every visit requires a new lookup or handshake. A static response may contain the same HTML as a page generated at request time. Advanced: observe request/response boundaries and trace the page-loading and rendering pipeline.

**Check:** what is the difference among a domain, web server, browser, HTML, CSS and JavaScript? Where are the files stored and where is code executed? Why might an API call fail while the page itself works?

## J04 · How do I create and publish a simple business website?

**Start:** an idea for a portfolio or company site. **End:** a visitor can open the site on a custom domain and retrieve the deployed resources. J03 picks up from the browser's side of this system.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Decide between a managed site builder, custom static site or another hosting approach according to product needs, control and maintenance. | BUILD-07, WEB-07 |
| 2 | Decide which code runs where. Write source files: for a small site, HTML markup, CSS styles and browser JavaScript may be enough; a more complex site can use TypeScript or a framework, and applications can also have server-side languages. | SW-10, SW-01, WEB-03, WEB-13, WEB-14, WEB-15 |
| 3 | Create a project folder with source, assets, configuration and optional dependency files. Use an editor/terminal, run a local development server when useful and inspect the site in the browser. Review AI-generated code as needed. | BUILD-01, SW-05, SW-08, WEB-12, BUILD-08 |
| 4 | Git tracks changes in the local repository. Commit a version and push it to a remote repository platform such as GitHub. Source storage, collaboration and hosting a live site are different responsibilities. | BUILD-02, BUILD-14 |
| 5 | A developer or automated runner checks out the selected commit, installs any required dependencies, runs tests and prepares deployable files. A plain site can be published as-is; a TypeScript/framework project can be transformed into HTML, CSS, JavaScript and other assets. | BUILD-03, BUILD-12, BUILD-14 |
| 6 | Select a hosting service. Static hosts serve published files; an application host runs a server program. Managed platforms can perform the build and deploy workflow, while physical data center infrastructure runs the work. | BUILD-04, BUILD-13, BUILD-09, BUILD-10, BUILD-11 |
| 7 | Publish the correct build output or server artifact to the hosting environment. Configure routing and runtime details if needed; a configured CI/CD workflow can repeat this after a new commit. Verify the actual public URL and deployed version. | BUILD-05, BUILD-12, BUILD-13, BUILD-14 |
| 8 | Register or use a domain, configure DNS, ensure HTTPS and understand CDN and browser caching. A browser sends HTTP requests and receives the published files or a generated response; frontend JavaScript executes in the visitor's browser. | INT-05, INT-06, BUILD-06, WEB-02, WEB-11, WEB-15 |
| 9 | Test navigation, accessibility and errors; verify analytics/privacy choices and understand where failures show up. | OPS-05, OPS-04, OPS-07 |

### Follow the actual files and code

| Implementation | What the repository contains | Build or packaging result | What the host does and where the code runs |
| --- | --- | --- | --- |
| Plain static website | `index.html`, `styles.css`, `app.js`, images | The same files; a build is optional | Static host serves files over HTTP; the browser parses HTML and CSS and executes JavaScript. |
| Frontend with a build step | Source such as `src/main.ts`, styles, components, `package.json` and a lockfile | For example `dist/index.html`, browser JavaScript/CSS bundles and assets | Static host serves the generated files; TypeScript or framework source is typically transformed first. |
| Website with a backend | Frontend plus server code such as `server.py` or a Java/Node.js project and configuration | Browser assets plus a separate server artifact, executable environment or image | Application host starts the backend runtime or function; it responds to HTTP/API requests and can serve or generate pages. The frontend remains browser-side. |

The names are illustrative conventions, not mandatory project layouts. GitHub is one repository platform; GitHub Actions is an example of a configurable build/deploy workflow; GitHub Pages is an example of static hosting. A project can instead combine a repository with an independent host. A managed website builder can hide much of this workflow. Neither a static website nor a site builder inherently requires your own database; a form or newsletter can use an external service instead.

**Check:** when you change a source file, what steps are needed for a visitor to see the change? Does pushing to GitHub itself publish the site? Which files get delivered to the browser and which code runs on the server? Who is responsible for a broken build or deploy?

## J05 · How do I build a web application with real users and saved data?

**Start:** a requirement for accounts and a private saved task list or inventory. **End:** two users can safely use their separate data in a deployed application.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Define what runs in the browser, what requires trusted server execution and what must persist. | WEB-07, DATA-01, DATA-02, OPS-01 |
| 2 | Choose a managed application platform, backend-as-a-service or independently deployed backend/database. Compare runtime and isolation boundaries. | BUILD-07, BUILD-04, BUILD-10, BUILD-11, BUILD-13 |
| 3 | Model users, tasks and ownership; choose schema, constraints and storage for files. Transactions protect concurrent changes. | DATA-03, DATA-04, DATA-10 |
| 4 | Sign in and store suitable session state, enforcing permission checks on the backend. | WEB-05, DATA-05, OPS-01, OPS-03 |
| 5 | Follow an API request through proxy, validation, business logic and database access, then back to the frontend. | DATA-09, WEB-06, DATA-01, DATA-02, WEB-04 |
| 6 | Store secrets outside the public frontend; integrate external services as needed and verify callbacks/webhooks. | DATA-06, OPS-02, OPS-03 |
| 7 | If needed, cache read results or queue slow work, with limits and reliable retries. | DATA-07, DATA-11, OPS-08, DATA-10 |
| 8 | Build, test and deploy the correct version and configuration; plan safe data changes. | BUILD-03, BUILD-05, BUILD-12, BUILD-14, DATA-03 |
| 9 | Observe errors, recover data, add capacity if needed and measure running costs. | OPS-04, OPS-05, OPS-06, OPS-07, DATA-08 |

**Check:** can user A access user B's tasks by guessing an ID? Where does the source of truth live across refreshes and multiple devices? Advanced: compare stateless functions with long-running servers, transactions, cache invalidation and job delivery.

## J06 · What is an AI model and how does it learn?

**Start:** a task such as predicting whether a message is spam. **End:** choose a model approach and understand the difference between training and using it.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Decide whether explicit rules, traditional ML or generative AI are appropriate. | AI-01 |
| 2 | Represent examples as input and define what a good prediction means. | AI-02, DEV-02 |
| 3 | Train on examples and evaluate on separate data; distinguish changes to weights from inference. | AI-03, AI-06 |
| 4 | For neural networks, trace tensors and learned weights through matrix operations and layers; accelerators may parallelize calculations. | AI-08, AI-04, DEV-07 |
| 5 | Contrast predicting a class with generating text, images or other outputs; optionally explore pretraining and adaptation. | AI-05, AI-09, LLM-01 |
| 6 | Choose where the model runs and measure task quality, resource requirements and limitations. | AI-06, AI-07 |

**Check:** why isn't every model an LLM? Why does one plausible output not establish that the model works?

## J07 · What happens from Send to an AI chat response?

**Start:** a question is typed into a cloud-hosted chat in a browser. **End:** new response text is visible and the app completes the turn. This integration journey combines the device, network, application, model and response paths. It describes an illustrative architecture, not undocumented details of a named AI service.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | A mouse click or touch produces a device report. Controllers and memory transfer make it available to CPU and driver; the OS delivers an input event to the browser. The already-typed text is separate. | DEV-06, DEV-11, DEV-04, SW-09, WEB-04 |
| 2 | The loaded browser JavaScript handles the event, reads the message, can display it locally, serializes it as bytes and prepares an HTTP request with appropriate headers, body and credentials. | DEV-02, DEV-09, SW-06, WEB-15, WEB-06, WEB-05, WEB-02 |
| 3 | Reuse an existing connection or resolve DNS and establish a protected transport connection. The layers prepare data for delivery. | WEB-11, INT-05, INT-04, INT-06, INT-07, INT-10 |
| 4 | Driver and NIC use buffers to send frames; link coding and radio modulation or wired transmission convert bits into a physical signal. The other end recovers the bits. | NET-02, DEV-11, NET-01, NET-08, NET-09, NET-10, NET-04 |
| 5 | The gateway selects the next hop; an access link connects to an ISP. Independent networks forward packets, potentially over long-distance fiber. | NET-05, NET-06, INT-08, INT-02, INT-09, INT-03 |
| 6 | An edge or proxy may terminate TLS, check identity and permissions, enforce limits and direct the request to a healthy application service. | DATA-09, DATA-05, OPS-08, OPS-01, DATA-08 |
| 7 | In a data center the server receives bytes, the OS gives them to the application, and trusted business logic selects the conversation or model. The application and model serving hardware may be separate. | BUILD-09, SW-07, DATA-01, LLM-05 |
| 8 | Assemble instructions, user message, relevant history and optional tools or retrieved evidence. Select within a context budget, then tokenize formatted input. Credentials are not inherently model content. | LLM-05, LLM-18, LLM-07, LLM-02 |
| 9 | Route inference work; model weights may already be loaded onto accelerators. A serving system can schedule requests in batches and, for large models, divide work across devices. | LLM-06, LLM-14, DEV-07 |
| 10 | Map token IDs to vectors and represent order. Prefill processes input positions through attention, feed-forward layers and matrix calculations. | LLM-10, LLM-03, LLM-11, AI-08, LLM-04 |
| 11 | Produce scores for the next token, apply the chosen decoding rule, and append the selected token. Reuse earlier attention information via a KV cache where available. | LLM-12, LLM-04, LLM-13 |
| 12 | Repeat decoding. Some systems allocate additional inference-time computation before an output or tool call; this does not supply fresh external facts by itself. | LLM-04, LLM-17 |
| 13 | Optional branch: a structured tool call is validated and executed outside the model. The result or failure can be added to context; an orchestrator can perform another bounded iteration. | LLM-15, DATA-06, LLM-16, LLM-09, LLM-05 |
| 14 | Convert generated token IDs to text and frame response events or buffer the complete response. Output checks and buffering can influence timing. | LLM-08, WEB-10, WEB-02 |
| 15 | Return traffic follows the connection and network path, not necessarily the same physical route as the outgoing request. The client incrementally receives authenticated bytes and assembles complete events. | INT-02, INT-10, INT-06, NET-06, NET-02, WEB-10 |
| 16 | Browser JavaScript updates application state and the DOM. The browser renders the updated styled page, and a display engine sends pixel values to the panel, producing visible light; generation and delivery may still be ongoing. | WEB-15, WEB-04, WEB-13, WEB-14, WEB-08, DEV-10 |
| 17 | Generation stops, reaches a limit or is cancelled. The application settles the displayed turn and may persist conversation state; releasing server resources requires appropriate cancellation propagation. | LLM-04, LLM-08, LLM-05, DATA-02, OPS-05 |

**Optional paths:** wired Ethernet or cellular instead of Wi-Fi; a reused connection rather than a new handshake; a model with no tools or retrieval; an API with buffered rather than streamed output. Different systems can order checks, routing, context selection and serving differently. Do not equate illustrative device or model implementations with universal ones.

**Check:** why can a sent bubble appear before a server receives anything? Where does a cookie stop being relevant to model input? What changes if an earlier preference is omitted, no tool is available, or a response stream is cancelled? Advanced: trace representation changes and state ownership from bytes, signals and packets through token IDs, vectors and generated text to pixels.

## J08 · How do I add an AI feature to my own product?

**Start:** a working site or application and a task where AI adds genuine value (e.g. summarizing a submitted document). **End:** an AI feature that can be evaluated and operated responsibly.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Specify inputs, expected outputs, errors, evaluation examples and when a non-AI approach is better. | AI-01, AI-06 |
| 2 | Choose hosted API or self-hosted model based on quality, latency, cost and data constraints. | AI-07, OPS-07 |
| 3 | Put privileged calls behind an appropriate backend, keep secret keys private and validate user inputs and permissions. | DATA-01, DATA-05, OPS-01, OPS-02 |
| 4 | Assemble instructions and context; if needed, retrieve authorized relevant documents or define authorized tools. | LLM-05, LLM-18, LLM-07, LLM-15, OPS-04 |
| 5 | Call the model, process output as untrusted data and optionally stream it to the frontend. An agent is optional if a bounded multi-action workflow is genuinely needed. | LLM-04, LLM-08, LLM-16, LLM-09 |
| 6 | Test real task quality, failure behavior, data exposure and cost per use before release. | AI-06, OPS-03, LLM-09, OPS-07 |
| 7 | Observe errors and usage; enforce timeouts, quotas, fallback behavior and a way to disable or roll back the feature. | OPS-05, OPS-06, OPS-08, BUILD-05 |

**Check:** if the model invents an answer, leaks input or the provider is down, what should the rest of the application do?
