# Learning journeys

A journey is a question, a starting state, an ordered sequence through existing concepts, and a useful destination. It is not a second copy of the knowledge base. The following are proposed route outlines, not scripts for the future website.

Both levels follow the same causal path. At Basic depth, explain the responsibility of each component and what it passes to the next; at Advanced depth, inspect the mechanism, representation and alternatives. Teach recurring mechanisms once, then refer back to them. Concept IDs are from the [catalog](README.md).

## Suggested starting routes

| Reader | Suggested journeys |
| --- | --- |
| Curious non-technical reader | J01, J02, J03, J07 |
| Founder building a website | J03, J04, then J05 if the product needs accounts, shared data or trusted logic |
| Founder building an AI product | J04 or J05, J06, J07, J08 |
| Technically experienced reader | Start at any journey, expand Advanced and fill gaps from prerequisites |

These routes are choices, not a mandatory linear course.

## J01 · What happens inside my device?

**Start:** a laptop or phone with a local app open. **End:** the app processes input and updates the display without using the internet.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Identify the physical components and what is connected to what. | DEV-01, DEV-06 |
| 2 | Represent a character or image as bits and bytes; understand that a representation requires an encoding. | DEV-02, DEV-03 |
| 3 | Locate a saved program and its resources on storage, then load what is needed into memory. | DEV-05, SW-01, SW-04 |
| 4 | The OS schedules the process, CPU executes instructions and input is delivered through drivers. | DEV-04, SW-02, SW-03, DEV-06 |
| 5 | The app changes local state; the display hardware presents the resulting pixels. | SW-06, DEV-07, DEV-06 |
| 6 | Compare what happens if the program lacks memory, processing capacity or storage. | DEV-08 |

**Check:** why can changing a file on disk look instantaneous even though the machine performed several different operations? Advanced: trace buffers and CPU/OS control flow.

## J02 · How do two devices communicate?

**Start:** two computers/phones on a local network. **End:** a small message reaches the other device.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | An app produces encoded bytes and asks its OS to send them. | DEV-02, SW-06, SW-07 |
| 2 | The machine decides whether the destination is local and selects the next hop and interface. | NET-05, NET-06 |
| 3 | The network stack prepares data in memory and the adapter prepares a frame. | NET-02, INT-04, INT-07 |
| 4 | The physical link carries a signal through air or cable; the receiver decodes it. | NET-01, NET-03, NET-04 |
| 5 | The switch or access point delivers the frame as appropriate; the receiving machine processes packet and transport information. | NET-03, NET-05, INT-04 |
| 6 | The destination application interprets the recovered data and may respond. | SW-06, SW-07 |
| 7 | Explore what changes if a device is not local or the link is congested. | NET-06, NET-07, INT-01 |

**Check:** why can the two devices exchange information with no working internet connection? Advanced: distinguish link vs IP vs transport addresses and trace the physical signal separately from the packet.

## J03 · What happens when I open a website?

**Start:** a connected device; type a URL into a browser. **End:** an interactive page appears.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | The browser parses the URL, checks whether it has reusable cached resources/connections and, when needed, resolves the hostname through DNS. | WEB-01, INT-05 |
| 2 | The OS and network interface send traffic through the local gateway and ISP across internet networks. DNS traffic itself uses a network path. | NET-02, NET-04, NET-06, INT-01, INT-02, INT-03 |
| 3 | A new connection uses transport and TLS to establish protected communication (or the browser reuses one). | INT-04, INT-06, INT-07 |
| 4 | The browser requests the page and receives a response from the host, a CDN or an application server. | WEB-02, BUILD-04, BUILD-06 |
| 5 | HTML is parsed, and styles, scripts, fonts and other resources may be fetched. The browser renders the page. | WEB-03, WEB-07 |
| 6 | User interaction triggers code; the browser may update state locally or call an API. | WEB-04, WEB-06 |
| 7 | Explain how a returning visit can differ through cookies, session state, cache and connection reuse. | WEB-05, WEB-01 |

This order is a dependency-friendly explanation; DNS, connections, requests and rendering can overlap. Advanced: explore protocol encapsulation, HTTP versions, parsing and incremental rendering.

**Check:** where are the code and data at each moment? Why can a website break even with fast internet?

## J04 · How do I create and publish a simple business website?

**Start:** an idea for a portfolio or company site. **End:** a visitor can open the site on a custom domain.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Decide between a managed site builder (e.g. Squarespace-style) and a custom static site, based on content, control and maintenance. | BUILD-07, WEB-07 |
| 2 | For the custom route, create files and run locally; use AI to assist without skipping basic review. | BUILD-01, SW-05, SW-08, WEB-03, BUILD-08 |
| 3 | Track code with Git and push a commit to a repository such as GitHub. | BUILD-02 |
| 4 | Choose a static host (e.g. a GitHub Pages or Cloudflare Pages-style service); configure the optional build and tests. | BUILD-03, BUILD-04 |
| 5 | Deploy the output and verify the actual public URL. A later commit may trigger a new deploy. | BUILD-05 |
| 6 | Register or use an existing domain, configure DNS, ensure HTTPS and understand the role of CDN caching. | INT-05, INT-06, BUILD-06 |
| 7 | Test navigation, accessibility and errors; verify analytics/privacy choices and understand where failures would show up. | OPS-05, OPS-04, OPS-07 |

**Branches:** a managed site builder generally absorbs source/build/hosting workflow beneath its interface; a custom static site exposes it. Neither inherently requires your own database. A form or newsletter can use an external service instead.

**Check:** does pushing to GitHub itself publish the site? What does the domain point at? Who is responsible for a broken deploy?

## J05 · How do I build a web application with real users and saved data?

**Start:** a requirement for accounts and a private saved task list or inventory. **End:** two users can safely use their separate data in a deployed application.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Define what runs in the browser, what requires trusted server execution and what must persist. | WEB-07, DATA-01, DATA-02 |
| 2 | Choose a managed application platform, backend-as-a-service or independently deployed backend/database. | BUILD-07, BUILD-04 |
| 3 | Model users, tasks and ownership; choose schema, constraints and storage for any files. | DATA-03, DATA-04 |
| 4 | Sign in and store suitable session state, enforcing permission checks on the backend. | WEB-05, DATA-05, OPS-01 |
| 5 | Follow a create/read/update/delete API request through validation, database access and the result returned to the frontend. | WEB-06, DATA-01, DATA-02, WEB-04 |
| 6 | Store secrets outside the public frontend; integrate external services (if needed) and verify callbacks/webhooks. | DATA-06, OPS-02, OPS-03 |
| 7 | Build, test and deploy the correct version and configuration; plan safe data changes. | BUILD-03, BUILD-05, DATA-03 |
| 8 | Observe errors, recover data, add capacity if needed and measure running costs. | OPS-04, OPS-05, OPS-06, OPS-07, DATA-07, DATA-08 |

Advanced: compare stateless functions with long-running servers; explain transactions, access control, independent deployment and why retries must not create duplicate records.

**Check:** can user A access user B's tasks by guessing an ID? Where does the source of truth live across refreshes and multiple devices?

## J06 · What is an AI model and how does it learn?

**Start:** a task such as predicting whether a message is spam. **End:** choose a model approach and understand the difference between training and using it.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Decide whether explicit rules, traditional ML or generative AI are appropriate. | AI-01 |
| 2 | Represent examples as input and define what a good prediction means. | AI-02, DEV-02 |
| 3 | Train on examples and evaluate on separate data; distinguish learning from inference. | AI-03 |
| 4 | Introduce neural networks, parameters, tensors and hardware where neural networks are useful. | AI-04, DEV-07 |
| 5 | Contrast predicting a class with generating text, images or other outputs. | AI-05, LLM-01 |
| 6 | Choose where the model runs, measure task quality and understand its limitations. | AI-06, AI-07 |

**Check:** why isn't every model an LLM? Why does one plausible output not establish that the model works?

## J07 · What happens from Send to an AI chat response?

**Start:** a question is typed into a cloud-hosted chat app. **End:** the answer is rendered on screen. This is the original journey, now an integration journey rather than the whole curriculum. It describes a plausible implementation, not a documented private ChatGPT architecture.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | A mouse click or touch produces a device event; OS, browser and app handle it. Messages and click data are separate. | DEV-06, DEV-04, SW-02, WEB-04 |
| 2 | App encodes its request; HTTP data includes the message and may include a conversation identifier and eligible authentication credentials. | DEV-02, WEB-06, WEB-05, WEB-02 |
| 3 | Reuse a connection or resolve DNS and establish a protected transport connection. The OS prepares data for transmission. | INT-05, INT-04, INT-06, INT-07, NET-02 |
| 4 | Network adapter converts data to signals; access point/gateway, ISP and internet routers deliver traffic toward the service. | NET-01, NET-04, NET-06, INT-02, INT-03 |
| 5 | Service edge/backend handles the incoming request, validates identity, may apply limits or checks, routes and schedules work. | DATA-01, DATA-05, BUILD-06, DATA-08, LLM-06 |
| 6 | Application gathers instructions, message/history and optional retrieved information or tool definitions; model input becomes token IDs and vectors. | LLM-05, LLM-02, LLM-07 |
| 7 | Accelerator processes context (prefill), attention transforms representations, incremental generation predicts tokens using cache and sampling. | DEV-07, LLM-03, LLM-04, LLM-06 |
| 8 | If a tool is needed, the service parses and checks the requested call, executes it externally and can return results for another model pass. | LLM-07, LLM-09, DATA-06 |
| 9 | Generated output is decoded and may be streamed; return traffic traverses the network. Generation and delivery can overlap. | LLM-08, WEB-02, INT-07, INT-02 |
| 10 | Browser consumes output, updates page state and renders pixels. Service may persist conversation state; cancellation may stop visible delivery and, depending on implementation, generation. | WEB-04, WEB-03, DEV-06, DATA-02, LLM-08 |

**Advanced expansion:** use the [existing 53-stop transcript](../transcript.md) for controller/interrupt/DMA, bit storage and modulation, DNS and caching, physical links and IP forwarding, edge auth and scheduling, KV caches and batching, tool execution, SSE/HTTP streams, and display rendering. Treat the prior weather question as an illustrative optional tool-use branch. Do not invent private system prompts, specific model internals or unseen routing for a named provider.

**Check:** why is a search or tool call a separate operation from token prediction? Why might an outgoing bubble appear before a request arrives and incoming text appear before the response is finished?

## J08 · How do I add an AI feature to my own product?

**Start:** a working site or application and a task where AI adds genuine value (e.g. summarizing a submitted document). **End:** an AI feature that can be evaluated and operated responsibly.

| Step | What happens | Concepts |
| --- | --- | --- |
| 1 | Specify inputs, expected outputs, errors, evaluation examples and when a non-AI approach is better. | AI-01, AI-06 |
| 2 | Choose hosted API or self-hosted model based on quality, latency, cost and data constraints. | AI-07, OPS-07 |
| 3 | Put privileged calls behind an appropriate backend, keep secret keys private and validate user inputs and permissions. | DATA-01, DATA-05, OPS-01, OPS-02 |
| 4 | Assemble prompts/context; optionally retrieve documents or define authorized tools. | LLM-05, LLM-07, OPS-04 |
| 5 | Call the model, process output as untrusted data and optionally stream it to the frontend. | LLM-04, LLM-08, LLM-09 |
| 6 | Test real task quality, failure behavior, data exposure and cost per use before release. | AI-06, OPS-03, LLM-09, OPS-07 |
| 7 | Observe errors and usage; enforce timeouts, quotas, fallback behavior and a way to disable or roll back the feature. | OPS-05, OPS-06, BUILD-05 |

**Check:** if the model invents an answer, leaks input or the provider is down, what should the rest of the application do?
