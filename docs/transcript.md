# From click to answer

The same route at three depths. This transcript describes an illustrative cloud assistant. See [the scope and sources](../SOURCES.md) for what is simulated.

## Device

### 1. It starts with a click.

**Basic**
Press Send. A tiny switch closes under your finger. Follow that electrical signal through Chrome, across the internet and inside an AI model.

**Intermediate**
A mechanical switch can bounce as it closes. Mouse firmware filters the rapid transitions so a single press registers once. Releasing it changes the circuit again.

**Advanced**
The controller samples button state and applies a debounce policy before reporting changes. Optical switches can instead detect an interrupted beam. We’ll follow a mechanical mouse with a USB receiver.

[Razer · Mechanical contacts and optical switches](https://www.razer.com/newsroom/press-releases/the-razer-viper-elevates-esports-with-optical-switches) · [Microsoft · Mouse and keyboard HID clients](https://learn.microsoft.com/en-us/windows-hardware/drivers/hid/keyboard-and-mouse-hid-client-drivers)

### 2. A signal becomes an event.

**Basic**
The mouse reports a button press and release to the computer. The operating system sends those events to Chrome, where your pointer is resting over Send.

**Intermediate**
Our wireless receiver appears as a USB Human Interface Device (HID). A driver interprets the button state. The OS already tracks the pointer position and knows which window should receive the input.

**Advanced**
A HID report descriptor defines how to interpret fields such as button bits and relative motion. The host schedules USB interrupt transfers. Window hit testing and pointer capture can affect which application gets the input.

[Microsoft · Mouse and keyboard HID clients](https://learn.microsoft.com/en-us/windows-hardware/drivers/hid/keyboard-and-mouse-hid-client-drivers) · [Chrome · Input events and hit testing](https://developer.chrome.com/blog/inside-browser-part4)

### 3. Which button did you hit?

**Basic**
Chrome checks what’s under your pointer. When you press and release on Send, the page gets a click event. Its JavaScript can now read the text and show your message immediately.

**Intermediate**
The renderer uses hit testing to find the target in the document (DOM). A click listener or a form submit handler can update the chat before any server answers. The bubble on screen proves very little about delivery.

**Advanced**
Input is routed to a renderer, where main-thread work can delay dispatch. DOM events travel through capture and bubbling phases. Our example handles form submission, prevents navigation and calls Fetch asynchronously.

[Chrome · Input events and hit testing](https://developer.chrome.com/blog/inside-browser-part4) · [MDN · The click event](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event) · [MDN · Fetch, bodies and credentials](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

### 4. What leaves the browser?

**Basic**
The app prepares an HTTP POST request. Its body carries your message and a conversation ID. Chrome can include a session cookie so the service can recognize you.

**Intermediate**
JavaScript calls Fetch with a URL, method, headers and JSON body. On this same-origin request, the browser attaches an eligible cookie. Other clients might send a bearer token in an Authorization header.

**Advanced**
Cookie scope and credential policy determine what gets attached. An HttpOnly cookie can be sent without being readable by page scripts. These are illustrative HTTP fields, before transport encoding. The model never needs the session secret.

[MDN · Fetch, bodies and credentials](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [RFC 6265 · HTTP cookies](https://www.rfc-editor.org/rfc/rfc6265) · [RFC 9110 · HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110)

## Local network

### 5. Where is the service?

**Basic**
Chrome checks for a usable connection. If it needs a new one and has no saved address, it asks DNS for the server’s IP address. That lookup uses the hostname, not your weather question.

**Intermediate**
A recursive resolver can answer from cache or follow referrals from root to top-level domain to authoritative server. The DNS query itself needs a network path. We’ll follow that path next.

**Advanced**
A connection pool hit can skip both lookup and handshake. A fresh resolution may return A and AAAA records for an edge endpoint. Cached records have lifetimes. Resolver choice and encrypted DNS settings vary.

[Chromium · Network stack](https://www.chromium.org/developers/design-documents/network-stack/) · [Cloudflare · DNS resolution](https://www.cloudflare.com/learning/dns/what-is-dns/)

### 6. Across the room by radio.

**Basic**
Your computer needs a way off the local network. Its Wi-Fi adapter sends data in frames over radio waves to an access point, often built into the same box as your router.

**Intermediate**
The computer checks its routing table. For a remote IPv4 address it usually sends to the default gateway. If needed, ARP looks up the gateway’s local hardware address.

**Advanced**
A Wi-Fi adapter wraps a network packet in an 802.11 data frame and competes for airtime. Link acknowledgments and retries cover this hop. WPA protects the wireless link separately from the service’s TLS connection.

[IBM Redbooks · TCP/IP and wireless LANs](https://www.redbooks.ibm.com/redbooks/pdfs/gg243376.pdf#page=424) · [RFC 826 · Address resolution](https://www.rfc-editor.org/rfc/rfc826) · [Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/)

### 7. Out of your home network.

**Basic**
The router forwards packets toward your internet provider. In this IPv4 example, network address translation (NAT) lets several devices share one public IP address.

**Intermediate**
The router records a mapping between a private address and port and an outside address and port. It can use that mapping to direct a returning packet to the correct device.

**Advanced**
In this NAPT example the gateway rewrites the source IP and port and adjusts checksums. Another translation may occur at the carrier. With globally routed IPv6, this address translation step is often absent.

[RFC 3022 · Traditional NAT and NAPT](https://www.rfc-editor.org/rfc/rfc3022) · [Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/)

### 8. The first mile of fiber.

**Basic**
At a fiber connection, a small box called an ONT converts data into optical signals. Light carries the bits to your internet service provider (ISP), which connects your neighborhood to larger networks.

**Intermediate**
The ISP aggregates access links and routes packets toward other networks. A cable modem or a cellular radio could replace this first mile. Even a question about Tokyo might be served nearby.

**Advanced**
A residential optical access network can share a fiber through passive splitters. The provider terminates that access link and forwards IP traffic onward. Physical paths need not match geographic distance.

[Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/) · [Nokia · Passive optical networks](https://www.nokia.com/asset/f/212651/#page=4) · [TeleGeography · Submarine cable map](https://www.submarinecablemap.com/)

## Internet

### 9. A series of local decisions.

**Basic**
Each router reads a destination IP address and chooses the next hop. Networks exchange routes using BGP. Your traffic might cross an ocean or stay in the same city.

**Intermediate**
ISPs can exchange traffic directly through peering or buy transit. A DNS reply can come back along a different path. With an address in hand, Chrome can reach the assistant’s front door over these same kinds of links.

**Advanced**
BGP advertises reachable address prefixes between autonomous systems. Policy influences which route is installed. Forwarding typically uses longest-prefix matching. BGP doesn’t compute a fresh end-to-end route for each packet.

[RFC 4271 · Interdomain routing with BGP](https://www.rfc-editor.org/rfc/rfc4271) · [Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/) · [TeleGeography · Submarine cable map](https://www.submarinecablemap.com/)

### 10. A private connection.

**Basic**
For a new HTTPS connection, Chrome checks the service’s certificate and agrees on encryption keys. Routers can still see where packets go, but they can’t read the words inside.

**Intermediate**
HTTP/2 typically runs over TCP and TLS. HTTP/3 runs over QUIC, which integrates TLS and uses UDP. Both can carry multiple requests on one connection. The earlier DNS traffic had its own transport.

**Advanced**
In a full TLS 1.3 handshake, Chrome validates the certificate chain and hostname, verifies proof of key possession and derives traffic keys. The service endpoint can decrypt the request. This is separate from recognizing the user.

[RFC 8446 · TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446) · [RFC 9114 · HTTP/3](https://www.rfc-editor.org/rfc/rfc9114) · [RFC 9000 · QUIC streams](https://www.rfc-editor.org/rfc/rfc9000)

### 11. What if a packet goes missing?

**Basic**
Now the HTTP request can travel inside encrypted packets over the links we just saw. TCP or QUIC detects missing data and sends it again. The receiving application reads an ordered stream.

**Intermediate**
Message boundaries, transport segments and IP packets rarely line up. An entire short request might fit in one packet. Here we split a longer stream into four ranges so you can test loss.

**Advanced**
TCP uses byte sequence numbers, acknowledgments and retransmission. QUIC acknowledges packet numbers and can resend lost stream ranges in new packets. A gap on one QUIC stream need not stall unrelated streams.

[RFC 9293 · TCP reliability](https://www.rfc-editor.org/rfc/rfc9293) · [RFC 9000 · QUIC streams](https://www.rfc-editor.org/rfc/rfc9000)

## Servers

### 12. Who’s asking?

**Basic**
An edge server opens the encrypted request. The service can check your session, your right to access this chat and whether you’ve sent too many requests. It can reject the request before a model sees it.

**Intermediate**
Authentication establishes identity. Authorization checks access to the conversation and model. A rate limiter can return HTTP 429. These checks can be distributed across several services.

**Advanced**
An ingress proxy may terminate TLS, apply request limits and forward the request over a new protected connection. A backend can validate a session and check ownership of the supplied conversation ID. Our diagram combines these logical boundaries.

[RFC 9110 · HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110) · [RFC 6265 · HTTP cookies](https://www.rfc-editor.org/rfc/rfc6265) · [RFC 6585 · Rate limiting](https://www.rfc-editor.org/rfc/rfc6585)

### 13. The cloud has an address.

**Basic**
The service needs a place to run the model. Inside a data center, racks of servers draw power, move heat into cooling systems and exchange data over high-speed links.

**Intermediate**
The edge that accepted your request may be far from the compute cluster. Private network links can carry the work to another facility. Hardware placement depends on capacity, model availability and service policy.

**Advanced**
Network switches connect hosts and racks. Accelerator nodes also use fast local interconnects. Power delivery and cooling constrain how many processors a rack can sustain. This is a conceptual facility, not a map of OpenAI.

[Google · Data center infrastructure](https://datacenters.google/discover-more/photo-gallery/) · [NVIDIA · H100 architecture](https://www.nvidia.com/en-us/data-center/h100/)

### 14. One request, many servers.

**Basic**
A load balancer directs work to an available application server. That server coordinates the chat, fetches the right conversation and prepares a separate request for the model.

**Intermediate**
A load balancer can use health checks and outstanding work to choose a backend. The app might also check content policy, select a model or return an error. Picking an app server and scheduling GPU work are different decisions.

**Advanced**
Our example uses least outstanding work across healthy replicas. Other services route by affinity, geography or a weighted policy. A request identifier can link logs across hops without becoming part of the model input.

[AWS · Load balancing](https://aws.amazon.com/what-is/load-balancing/) · [OpenAI API · Conversation state and context windows](https://platform.openai.com/docs/guides/conversation-state)

## Context

### 15. More than your message.

**Basic**
The app builds the context the model can use. It combines your question with system or developer instructions, selected chat history and descriptions of available tools. Your login cookie stays outside.

**Intermediate**
The system prompt can set behavior. A developer message can specify how an app should answer. An earlier user turn might say which units to use. The tool description explains how to ask for a lookup. It contains no weather reading.

**Advanced**
We show an illustrative role hierarchy. Providers format these roles differently. The orchestration layer selects messages and tool schemas for inference. Transport headers, account checks and the model’s serialized input serve separate purposes.

[OpenAI API · Message roles and instructions](https://platform.openai.com/docs/guides/prompt-engineering) · [Hugging Face · Chat templates](https://huggingface.co/docs/transformers/chat_templating) · [OpenAI API · Function calling](https://platform.openai.com/docs/guides/function-calling)

### 16. What can fit inside?

**Basic**
A model’s context window has a size limit. The app may keep recent turns, summarize older ones or search saved material for relevant passages. A detail left out might never reach the model.

**Intermediate**
Retrieval can search an authorized collection by keywords or similarity between numeric representations called embeddings. A matching excerpt can travel with the question. Our weather example needs no document search.

**Advanced**
A retrieval system may filter by permissions, rank candidates, deduplicate excerpts and budget input tokens against expected output. Real systems may estimate or tokenize repeatedly as they assemble the prompt. Retrieved text can be stale or misleading.

[OpenAI API · Conversation state and context windows](https://platform.openai.com/docs/guides/conversation-state) · [OpenAI API · File search](https://platform.openai.com/docs/guides/tools-file-search)

### 17. From words to IDs.

**Basic**
A tokenizer splits the formatted input into pieces called tokens and maps each to an ID. A token can include a space or cover only part of a word. Watch the same text take fewer IDs as pieces merge.

**Intermediate**
A model-specific chat template identifies roles and turn boundaries. Here we isolate your message. Our tiny byte-pair encoder starts with UTF-8 bytes and applies an ordered list of merge rules.

**Advanced**
Each byte starts with an ID from 0 to 255. We assign new IDs to merged pairs. Our rules are hand-built. Production BPE tokenizers often learn ranks from data and pre-split the text. Special control tokens can sit outside those merges.

[Hugging Face · Chat templates](https://huggingface.co/docs/transformers/chat_templating) · [Hugging Face · Byte-pair encoding](https://huggingface.co/learn/llm-course/en/chapter6/5)

## Inference

### 18. Waiting for a GPU.

**Basic**
The model service may queue the token IDs. A scheduler can group several requests into a batch so a graphics processor (GPU) works on them together. Your conversation stays separate.

**Intermediate**
In continuous batching, completed requests leave and new ones can join between generation steps. Long prompts consume more computation up front. Active sequences also need memory while replies grow.

**Advanced**
Schedulers budget tokens and space for cached attention data. Paged allocation can reduce fragmentation. This simplified queue admits three independent requests per round with equal service times, ignoring priority and cache locality.

[Kwon et al. · PagedAttention and LLM serving](https://arxiv.org/abs/2309.06180) · [NVIDIA · Prefill and decoding](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/)

### 19. The first pass through the model.

**Basic**
Each token ID selects a list of numbers called an embedding. GPUs process many positions together through layers of a transformer. This first pass over the input is called prefill.

**Intermediate**
The model also needs position information to distinguish word order. Its learned weights transform the numbers using many matrix multiplications. A large model can spread that work across several accelerators.

**Advanced**
A decoder-only transformer applies repeated attention and feed-forward blocks with residual connections and normalization. Parallelism can split tensors or layers across devices. Inference uses learned weights without updating them for this request.

[Vaswani et al. · Attention Is All You Need](https://arxiv.org/abs/1706.03762) · [NVIDIA · H100 architecture](https://www.nvidia.com/en-us/data-center/h100/) · [NVIDIA · Prefill and decoding](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/)

### 20. Which pieces matter here?

**Basic**
Attention lets a position mix information from itself and earlier positions. Select a word. Later words are masked, so they can’t contribute to that position even though the GPU processes the prompt together.

**Intermediate**
Each position produces a query, a key and a value. A query scores the allowed keys. Softmax turns those scores into weights for blending values. Different attention heads can learn different patterns.

**Advanced**
Scaled dot-product attention divides query–key products by the square root of the key dimension before softmax. Future logits are masked out. This single word-level example uses invented scores. Attention alone cannot explain the model’s decision.

[Vaswani et al. · Attention Is All You Need](https://arxiv.org/abs/1706.03762) · [Hugging Face · Key and value caching](https://huggingface.co/docs/transformers/en/cache_explanation)

### 21. One choice changes the next.

**Basic**
The model scores possible next tokens. A decoding rule chooses one, then the model uses that new token to predict again. Raising temperature spreads the odds across more choices.

**Intermediate**
The output layer produces scores called logits. Sampling chooses from a probability distribution. Greedy decoding takes the highest score. A likely continuation can still be factually wrong.

**Advanced**
Here we compute softmax over three invented logits divided by temperature. Production samplers may restrict the candidate set first. During decoding, a key–value cache often lets the model reuse work for previous positions.

[Hugging Face · Generation settings](https://huggingface.co/docs/transformers/en/main_classes/text_generation) · [Hugging Face · Key and value caching](https://huggingface.co/docs/transformers/en/cache_explanation) · [NVIDIA · Prefill and decoding](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/)

## Tools

### 22. A request within the request.

**Basic**
Training alone can’t reveal the current weather. The model can generate a structured tool call. The app checks it, runs an approved weather lookup and receives a report. Turn off the tool to compare.

**Intermediate**
A schema supplies the tool name and allowed arguments. The application validates the proposed city, checks permissions and runs the function. A hosted tool can also run on the provider’s side.

**Advanced**
A tool call may be generated over multiple decode steps. The runtime can validate the completed arguments, apply timeouts and associate the result with a call ID. The model doesn’t independently open a network socket.

[OpenAI API · Function calling](https://platform.openai.com/docs/guides/function-calling)

### 23. Back through the model.

**Basic**
With a tool, the app adds the report to the context and asks the model to continue. Without a report, the assistant should say what it can’t check. Neither path retrains the model.

**Intermediate**
The new tool result must also become tokens. The model can combine the reading with your earlier choice of units. Real tool calls can fail, return stale data or trigger another round of calls.

**Advanced**
An implementation may reuse an exact cached prefix and prefill just the new suffix. Otherwise it can recompute the whole prompt. Prefix reuse saves input processing and does not eliminate decoding the new answer.

[OpenAI API · Function calling](https://platform.openai.com/docs/guides/function-calling) · [vLLM · Automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)

## Response

### 24. Before the last word is ready.

**Basic**
The service turns generated tokens into text and can stream small updates back over HTTPS. In this example you can start reading sooner, even though both delivery modes finish together.

**Intermediate**
Server-sent events (SSE) are one way to carry updates. An event can hold several tokens or part of a word. Safety checks, buffering and network delays can change the rhythm.

**Advanced**
On a streaming POST the client can consume a Fetch response body incrementally. A byte chunk can split UTF-8 characters or SSE frames. The client must preserve decoder state and assemble complete events before applying deltas.

[OpenAI API · Streaming responses](https://platform.openai.com/docs/guides/streaming-responses) · [MDN · Reading a response stream](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams)

### 25. From bytes to pixels.

**Basic**
Chrome receives the updates. JavaScript adds the new text to the page. The browser works out where the letters go, paints them and combines layers for your display.

**Intermediate**
Text updates can change line breaks and move the rest of the page. Chrome can combine several updates before the next frame. The timing of visible words can differ from the timing of network events.

**Advanced**
Style recalculation and layout establish geometry. Paint records drawing operations, raster workers produce tiles and the compositor assembles a frame. A busy main thread can delay the visible reply even after bytes arrive.

[Chrome · Layout, paint and compositing](https://developer.chrome.com/blog/inside-browser-part3) · [MDN · Reading a response stream](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams)

### 26. The last pixel lights up.

**Basic**
Generation ends on a stop signal, a limit or cancellation. The app finishes the message. Your next question starts another trip, with as much of this conversation as the app chooses to include.

**Intermediate**
The service may persist messages or return a conversation identifier. The visible transcript can differ from the actual context of the next request. You can compare the same question with the lookup disabled.

**Advanced**
A client can abort a response stream, but server-side cancellation needs to propagate to release inference resources. A completed response, an interrupted request and a partially displayed answer can have different persistence policies.

[OpenAI API · Conversation state and context windows](https://platform.openai.com/docs/guides/conversation-state) · [MDN · Aborting Fetch and streams](https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort) · [Hugging Face · Generation settings](https://huggingface.co/docs/transformers/en/main_classes/text_generation)
