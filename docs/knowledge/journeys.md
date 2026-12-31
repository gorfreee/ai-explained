# Learning journeys

A journey is a question, a starting state, an ordered sequence through existing concepts, and a useful destination. Most journeys are outlines; J03 is the first developed lesson. Journeys connect canonical concepts rather than replace them. Both depths follow the same causal path: Basic explains responsibilities and handoffs, while Advanced reveals mechanisms and alternatives. Extension concepts are optional where a reader needs additional detail. The steps describe one plausible path; real operations can overlap, be cached, or vary by implementation.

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

**Developed pilot · Start:** a laptop or phone is already connected to the internet and the user opens a web address in a browser. **End:** the page is visible and responds to input. You should be able to trace the information from the address bar to the remote service and back to the screen, and identify which component is responsible when something fails.

Follow AI Explained's own [knowledge base](https://gorfreee.github.io/ai-explained/docs/knowledge/) as the running example. It is a public static site: GitHub Pages serves the published content, and the reader and search run locally in the browser. The path below describes a representative fresh HTTPS visit over a home Wi-Fi/fiber connection, not a measured trace of GitHub's infrastructure. Other connections, caches, redirects and hosting architectures change individual steps. J04 explains how the files reached the host in the first place; J05 explains the alternative with user accounts and a backend.

### Route at a glance

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Interpret the URL, find a usable connection or resolve the hostname. | WEB-12, WEB-01, WEB-11, INT-05 |
| 2 | Carry DNS and application traffic across a local link, ISP and internet networks. | NET-02, NET-05, NET-06, INT-08, INT-02, INT-09, INT-03 |
| 3 | Establish or reuse a secure transport connection. | INT-04, INT-06, INT-07, INT-10 |
| 4 | Request a resource using HTTP; the service selects a response. | WEB-02, BUILD-13, BUILD-04, BUILD-06, DATA-09 |
| 5 | Receive HTML, parse the document and discover associated resources. | WEB-02, WEB-03, WEB-13 |
| 6 | Apply CSS rules to the content and prepare layout. | WEB-14, WEB-08 |
| 7 | Execute JavaScript in the browser when scheduled. | WEB-15, WEB-04, WEB-06 |
| 8 | Produce a visual frame and display pixels. | WEB-08, DEV-10 |
| 9 | Respond to input, either locally or by requesting a service. | WEB-04, WEB-06, WEB-09 |
| 10 | Reuse resources and remember state on later visits where appropriate. | WEB-05, WEB-11, DATA-02 |

The order is a teaching sequence. Step 2 is how the DNS request in step 1 travels as well as how subsequent connection and HTTP traffic travel. Steps 5–8 can interleave and repeat; the browser can display content while resources are still arriving. The reader can follow Basic alone or reveal the additional mechanism at each step with Advanced.

### Step 1 — URL and DNS: where should the browser connect?

**Basic:** When you open `https://gorfreee.github.io/ai-explained/docs/knowledge/`, the browser recognizes the scheme `https`, the hostname `gorfreee.github.io` and the path `/ai-explained/docs/knowledge/`. The hostname identifies the service by name; the path identifies a resource within it. If the browser cannot reuse a suitable connection or cached information, it needs to find a network address for that host. It asks a DNS resolver to look up relevant records and receives one or more answers or an error. For this journey, assume it obtains a usable address. DNS has not yet fetched the HTML; it has helped the browser find where to send the request.

**Advanced:** The browser's networking component can consult local DNS/connection caches; its resolver may reach a recursive service through the OS or a browser-configured mechanism such as DNS over HTTPS. On a cache miss the resolver can follow DNS delegations to authoritative servers. The scheme determines that HTTPS is required; the default port is 443. Relative URLs will later be resolved against the document's base URL. A fragment such as `#J03` is handled in the browser rather than sent as part of the HTTP target.

**Handoff:** URL text → hostname lookup → address/connection candidate. Owner: browser and DNS resolver. A misspelled hostname or DNS outage can stop the visit before any request reaches the site. See WEB-01, INT-05, WEB-12, WEB-11.

### Step 2 — Local connection and the internet: how do the bytes travel?

**Basic:** The laptop is already connected to Wi-Fi and has network settings. To contact a remote DNS resolver or web server, the OS selects the wireless interface and sends data toward the home gateway. The adapter turns queued data into link frames and the radio uses an electromagnetic signal to carry encoded information to the access point. The gateway forwards the IP packets toward the ISP; in this example a fiber connection carries optical signals to the provider. Routers across interconnected networks forward the traffic toward its destination. On the way back, the same layers deliver the response, even if the exact route is different.

**Advanced:** At each layer, bytes acquire the control information needed for delivery. The OS may select a route using a destination prefix; local-link addressing targets the next hop rather than the remote server's adapter. Network hardware and drivers use transmit/receive queues, with DMA on applicable devices, to move data between buffers and the interface. A home IPv4 gateway may rewrite addresses and ports with NAT; IPv6 can route without it. A fiber ONT terminates the optical access link; the provider aggregates traffic. Inter-network BGP exchanges prefix reachability, while each router consults its forwarding table, reduces the packet's TTL or hop limit and creates framing for the next link. Physical paths could include metro fiber, backbone cables or exchanges, but the hostname alone cannot tell us which route was used.

**Handoff:** OS bytes → local frames → signals → recovered packets → next link. Owner: device, local router, ISP and other networks. Wi-Fi can work even while DNS or broadband access fails. See NET-02, NET-05, NET-06, INT-08, INT-02, INT-09, INT-03; J02 examines the physical local link in more detail.

### Step 3 — Transport and TLS: how do the browser and service communicate safely?

**Basic:** Knowing a network address is not enough. The browser needs a communication channel to the host's HTTPS endpoint. It may open a TCP connection and then establish TLS, or use QUIC for HTTP/3. TLS lets the browser verify the service's identity and protect the following HTTP messages from ordinary network observers. The service endpoint can then read those messages. If a suitable secure connection already exists, the browser can reuse it instead of repeating setup.

**Advanced:** For HTTPS over TCP, the endpoints establish TCP connection state and negotiate TLS keys and identity checks; HTTP messages travel as protected records over the byte stream. HTTP/3 instead operates over QUIC, whose reliable streams and secure handshake run over UDP. TLS typically uses the service certificate and proof of key possession plus cryptographic key agreement. Protected data can be split across many segments or packets, each carried locally by frames. Ordering, acknowledgment, retransmission, flow control and congestion control are transport responsibilities, not features of HTML. A TLS-terminating edge can establish a separate upstream connection; we do not assume the provider's private architecture.

**Handoff:** address and port → protected, usable transport channel. Owner: browser/OS transport and the remote endpoint. A wrong certificate or failed handshake can prevent an HTTPS page from loading. See INT-04, INT-06, INT-07, INT-10.

### Step 4 — HTTP and hosting: what exactly does the browser ask for?

**Basic:** The browser now asks the service for the document at `/ai-explained/docs/knowledge/` using HTTP. In a typical successful visit the server returns a status such as 200, headers and the HTML body. It may instead redirect, return an error or serve a previously cached representation. A static host serves published files; a different website could run backend code to produce HTML dynamically. The web server is responsible for making the resource available, but not for rendering it on your screen.

**Advanced:** In HTTP terms the request has method GET, a target for this path, host/authority information and headers. HTTP/2 or HTTP/3 use framed headers rather than the familiar HTTP/1.1 text format, but the method and response semantics are shared. A hypothetical successful reply contains `Content-Type: text/html` and may include HTTP caching metadata. A reverse proxy or CDN can answer from a suitable cached copy, forward the request to an origin, or reject it; dynamic origins may query databases or other APIs. GitHub Pages is a static hosting service; the repo's `docs/knowledge/index.html` is the published reader entry point, not server-side code that executes for each visitor. The exact serving and cache path is not established by this example.

**Handoff:** HTTP request → response headers and document bytes. Owner: hosting service, possibly a CDN/proxy and origin. A 404 may indicate a wrong path or missing deployment; a failed connection produces no ordinary HTTP response. See WEB-02, BUILD-13, BUILD-04, BUILD-06, DATA-09.

### Step 5 — HTML and the DOM: how does the browser understand a document?

**Basic:** The browser receives HTML, a text-based markup language, not a screenshot. It interprets elements such as headings, links and buttons and builds a tree of document objects called the DOM. An HTML file can refer to additional files. In this knowledge base the document contains topic sections, concept cards, and references to its stylesheet and scripts. The browser obtains those resources separately unless it can reuse them. The DOM is a live representation of the page, so the browser can start working with content before all the downloads finish.

**Advanced:** Incoming response bytes may be decompressed and decoded into characters. The HTML parser tokenizes markup and builds the DOM; for external resources, it resolves relative URLs against the document's base URL. For this project, `reader.css`, `reader.js`, `search.js` and `favicon.svg` are relative resources, with version query strings for the reader assets. Resource requests can start as soon as the browser discovers them; fetching can overlap with parsing, and scripts can affect the parsing schedule. `View Source` shows the original document markup, while the Elements inspector exposes the live DOM, which scripts may change.

**Handoff:** response bytes → decoded HTML → DOM and resource references. Owner: browser's parser and resource loader. An image or script may fail independently of the HTML. See WEB-02, WEB-03, WEB-13.

### Step 6 — CSS: how do the same words become a usable layout?

**Basic:** Stylesheets tell the browser how document elements should look and be arranged. The knowledge base uses `reader.css` to make headings, concept cards, navigation and reading layouts fit both large and narrow screens. The HTML supplies the content; CSS controls the visual presentation. With no stylesheet, much of the document could still exist and be readable, but it would look and behave differently.

**Advanced:** The browser parses selectors and declarations, combines them using cascade rules and computes the resulting styles for elements. Media queries can change applicable rules depending on viewport conditions. The rendering engine uses those styles and document structures to calculate layout geometry. The rules are not pixels themselves: the browser performs layout and painting. Depending on which resources and styles change, this work can repeat; it does not depend on every JavaScript file having finished execution first.

**Handoff:** CSS rules and DOM → computed styles and layout inputs. Owner: browser's style/rendering engine. A missing stylesheet can produce a readable but visually broken page. See WEB-14, WEB-08.

### Step 7 — JavaScript: where does the interactive program run?

**Basic:** The browser loads this site's JavaScript files and runs them on your computer. The reader script handles navigation, depth selection and the visible section. The search script indexes the already-delivered content and finds matching concepts and passages. It does not need to ask GitHub for a search result. This illustrates how a site can be hosted remotely yet perform useful computation locally, without its own application server or database.

**Advanced:** Both scripts use `defer`, so the browser can fetch them while parsing the HTML and execute them after the parsing work finishes, in document order. The JavaScript engine evaluates the code and the browser provides APIs for selecting DOM nodes, registering event listeners and reading or changing the location fragment. The search index is created lazily in browser memory when needed. The event loop schedules interaction and rendering; asynchronous tasks may finish later. On a different site, JavaScript could use Fetch to request data from an API, but the search in this specific reader operates on content already in the document.

**Handoff:** JavaScript bytes → execution and event handlers in the browser → updated application state or DOM. Owner: browser's JavaScript engine and web APIs. A syntax error or script download failure can break interactivity even though the document loaded. See WEB-15, WEB-04, WEB-06.

### Step 8 — Rendering and the display: how do instructions become visible light?

**Basic:** The browser calculates where document elements belong, draws their text, backgrounds and images, and combines them into a screen frame. The device's graphics and display electronics present that image; its physical pixels produce or modulate light. Your eyes finally see the page. A changed search result or a resized window can cause a new frame without requesting a new HTML document.

**Advanced:** The browser's rendering pipeline can involve style calculation, layout, paint records, rasterization, tile or layer composition, and coordination with the operating system compositor and graphics hardware. Implementation details and whether specific work runs on the CPU or GPU vary. The display engine reads frame pixel data for presentation with the required timing. The page may be painted incrementally and different parts of the pipeline may be skipped when a change does not require them. Long-running page code can delay updates even if all networking has finished.

**Handoff:** DOM and styles → geometry/drawing → frame pixel data → visible light. Owner: browser renderer, graphics and display subsystem. A fast download does not guarantee smooth rendering. See WEB-08, DEV-10.

### Step 9 — Interaction: what happens when you search or click?

**Basic:** Type `DNS` into the search bar. The browser delivers input events to the page; the search script compares the query with the local index and changes the visible results. Choosing a result changes the reader's visible content. There is no search API request in this example. In a booking website, however, clicking an availability button might send an API request and wait for a server's response before updating the displayed times.

**Advanced:** The browser creates and dispatches input or click events. Event handlers read the query from the input, use an in-memory index and update the DOM; result navigation changes the URL fragment. A fragment navigation does not by itself need to request a new document. For a server-dependent feature, `fetch()` can issue an HTTP request, then the code can inspect the status, decode JSON and update state when the promise settles. The same-origin policy limits certain cross-origin access; CORS can permit browser reads, but the server still needs appropriate authorization. An interface can show a pending or failed state while an API request is unresolved.

**Handoff:** user interaction → browser event → local state or network/API result → updated page. Owner: frontend and, when needed, backend. A feature can fail while the rest of the site still works. See WEB-04, WEB-06, WEB-09.

### Step 10 — Repeat visits: what is remembered and what has to be loaded again?

**Basic:** Reopen the site. The browser may already have the HTML, CSS or scripts cached, or may reuse its network connection. It may revalidate the cached files with the host. This reader also remembers its selected explanation depth in session storage when available. That preference is local to the browser session; it is not a user account stored on a server. A different application could use cookies for a login and keep shared bookings in a server-side database instead.

**Advanced:** Distinguish the browser's HTTP cache, DNS cache, connection state, DOM/JavaScript memory and web storage. Cache freshness can avoid transfers; conditional requests can receive a 304 and reuse content. `reader.js` stores the depth preference using `sessionStorage` when browser policy permits; reloading the document rebuilds the search script's in-memory index on demand. A site with accounts may send eligible cookies on requests and resolve a session on the backend, where authoritative records remain independent of the browser. A new deployment is subject to caching policies; the reader's versioned script and stylesheet URLs distinguish changed assets when the new HTML is fetched.

**Handoff:** previously stored resources or preferences → cached/revalidated content and restored local state. Owner: browser, any shared cache, and optional application data service. Clearing local state need not delete remote account data. See WEB-05, WEB-11, DATA-02.

### Try it with the real site

These observations use browser tools rather than a simulated interface. The expected observations follow from the project's published static files; exact timings, connection protocol, response statuses and cache behavior depend on your network/browser and are not claimed to be a recorded production trace.

1. Open a desktop browser's developer tools (Ctrl+Shift+I on Windows/Linux or Command+Option+I on Mac). Select **Network**, then open or reload the [knowledge base](https://gorfreee.github.io/ai-explained/docs/knowledge/).
2. Select the main document request. Inspect its Request URL, method, status, response headers, body and Timing; some connection phases may be absent or reused. The response is HTML, not a displayed image.
3. Find the stylesheet and the two scripts (`reader.css`, `reader.js`, `search.js`). Inspect the resource types and the initiator. Their query strings may identify versions. The request protocol column, if enabled, shows the negotiated HTTP version for observed requests.
4. Open **Elements** and locate a heading or search element; compare it with the main document's source. Narrow the browser window and observe how the same content is reflowed using CSS.
5. Clear the Network log, type `DNS` in the search bar and open a result. The search and fragment navigation themselves require no search endpoint or document reload. Inspect any unrelated requests separately rather than assume the log must always be empty.
6. Reload with and without **Disable cache** selected in DevTools. Compare transferred sizes and statuses, noting that this controls the browser HTTP cache for the open DevTools session, not every DNS cache, connection or CDN. Re-enable caching afterwards.

See the [Chrome DevTools Network reference](https://developer.chrome.com/docs/devtools/network/reference) for exact controls; other browsers have equivalent tools. The project's [source repository](https://github.com/gorfreee/ai-explained/tree/main/docs/knowledge) contains the actual files used in the example.

### Understanding check

| Suppose… | What would you expect, and why? |
| --- | --- |
| The home Wi-Fi is connected but the name does not resolve. | Local wireless delivery may be working; DNS resolution or upstream access could be failing. A DNS failure is not an HTTP 404. |
| The document returns 200 but the CSS returns 404. | The document can still be parsed and displayed; styles may be missing. Each resource's request has its own outcome. |
| JavaScript fails but the HTML still loads. | Content can remain available while search and navigation enhancements stop working. The reader includes a no-JavaScript reading path. |
| Search produces results without new Network requests. | The JavaScript code operates on browser memory and the existing document; useful interaction does not require a separate backend. |
| A repeat visit is quicker and reports some cached resources. | The browser may reuse bytes or connections, reducing work. This does not make the original DNS, TLS or HTTP mechanisms unnecessary. |
| A booking site needs the same private reservations on two devices. | Browser-local data is insufficient; an authorized service backed by shared persistent storage is needed. |

By the end, you should be able to explain the difference between the browser, domain, DNS, HTTP, TLS, web server, HTML, CSS, JavaScript and display; identify where each one acts; and separate network failure, missing files, client-side errors and API failures. The canonical concept cards linked throughout contain individual checks and authoritative references; they remain reusable across other journeys.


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
