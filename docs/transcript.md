# From click to answer

The same route at two depths. This transcript describes an illustrative cloud assistant. See [the scope and sources](../SOURCES.md) for what is simulated.

## Device

### 1. It starts with a click.

**Basic**
Press Send. A tiny switch closes under your finger. Follow that electrical signal through Chrome, across the internet and inside an AI model.

**Advanced**
A mechanical switch can bounce as it closes. Firmware filters those rapid transitions, then reports a stable button state to a USB receiver. Releasing it changes the state again. Optical mice can also use a light beam to sense button travel.

[Razer · Mechanical contacts and optical switches](https://www.razer.com/newsroom/press-releases/the-razer-viper-elevates-esports-with-optical-switches) · [Microsoft · Mouse and keyboard HID clients](https://learn.microsoft.com/en-us/windows-hardware/drivers/hid/keyboard-and-mouse-hid-client-drivers)

### 2. How does the CPU hear a click?

**Basic**
Your question is already in memory. The computer’s USB controller puts a tiny button report there too, then alerts the processor (CPU). The CPU runs instructions that read the report. At this point it’s just a button change.

**Advanced**
The host schedules USB transfers. In this example the controller uses direct memory access (DMA) to write a report into a RAM buffer. An interrupt signals completion. A CPU core runs a short handler and the driver can finish processing later. The typed text lives in a separate browser buffer.

[Linux kernel · USB transfers and completion](https://docs.kernel.org/6.2/driver-api/usb/URB.html) · [Microsoft · Interrupt service routines](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/introduction-to-interrupt-service-routines) · [Linux kernel · DMA and network buffers](https://docs.kernel.org/6.7/core-api/dma-api-howto.html) · [Microsoft · Mouse and keyboard HID clients](https://learn.microsoft.com/en-us/windows-hardware/drivers/hid/keyboard-and-mouse-hid-client-drivers)

### 3. A signal becomes an event.

**Basic**
The mouse reports a button press and release to the computer. The operating system sends those events to Chrome, where your pointer is resting over Send.

**Advanced**
Our USB receiver presents a Human Interface Device (HID). Its report descriptor tells the driver which bits mean button state and motion. The OS already tracks the pointer. Window hit testing and pointer capture help determine which app gets the event.

[Microsoft · Mouse and keyboard HID clients](https://learn.microsoft.com/en-us/windows-hardware/drivers/hid/keyboard-and-mouse-hid-client-drivers) · [Chrome · Input events and hit testing](https://developer.chrome.com/blog/inside-browser-part4)

### 4. Which button did you hit?

**Basic**
Chrome checks what’s under your pointer. When you press and release on Send, the page gets a click event. Its JavaScript can now read the text and show your message immediately.

**Advanced**
The renderer hit-tests the page to find a target. A busy main thread can delay dispatch. Events can pass through capture and bubbling phases. Our form handler prevents navigation, draws a chat bubble and calls Fetch asynchronously. The bubble can appear before the server receives anything.

[Chrome · Input events and hit testing](https://developer.chrome.com/blog/inside-browser-part4) · [MDN · The click event](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event) · [MDN · Fetch, bodies and credentials](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

### 5. What leaves the browser?

**Basic**
The app prepares an HTTP POST request. Its body carries your message and a conversation ID. Chrome can include a session cookie so the service can recognize you.

**Advanced**
Fetch supplies a URL, method, headers and JSON body. On this same-origin request, Chrome attaches an eligible session cookie. An HttpOnly cookie can travel with the request even though page scripts can’t read it. Other clients use bearer tokens. The model needs neither secret.

[MDN · Fetch, bodies and credentials](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [RFC 6265 · HTTP cookies](https://www.rfc-editor.org/rfc/rfc6265) · [RFC 9110 · HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110)

## Local network

### 6. Where is the service?

**Basic**
Chrome checks for a usable connection. If it needs a new one and has no saved address, it asks DNS for the server’s IP address. That lookup uses the hostname, not your weather question.

**Advanced**
Reusing a connection can skip both lookup and handshake. Otherwise a recursive resolver may answer from cache or follow referrals to find A or AAAA records. The query itself needs a network path. We’ll trace that path once, then reuse it for the encrypted chat.

[Chromium · Network stack](https://www.chromium.org/developers/design-documents/network-stack/) · [Cloudflare · DNS resolution](https://www.cloudflare.com/learning/dns/what-is-dns/)

### 7. From memory to the network card.

**Basic**
For a distant destination, your computer usually chooses the home router as its next stop. The operating system queues a packet in memory. A driver tells the network adapter where to find it so the adapter can prepare a local delivery called a frame.

**Advanced**
A route selects an interface and next hop. For IPv4, ARP can resolve the gateway’s hardware address. In one common design the driver posts a transmit descriptor with a buffer address and length. The adapter reads the bytes using DMA. Software and firmware can share frame assembly.

[Linux kernel · DMA and network buffers](https://docs.kernel.org/6.7/core-api/dma-api-howto.html) · [Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/) · [RFC 826 · Address resolution](https://www.rfc-editor.org/rfc/rfc826) · [IBM Redbooks · TCP/IP and wireless LANs](https://www.redbooks.ibm.com/redbooks/pdfs/gg243376.pdf#page=424)

### 8. How do bits cross the air?

**Basic**
The Wi-Fi radio turns groups of bits into tiny changes in a wave. An electric current oscillates in the laptop’s antenna, sending a radio wave across the room. A receiving antenna picks up a faint electrical copy. Flip a bit to see the wave change.

**Advanced**
Modern Wi-Fi splits coded data across many tones using OFDM. Symbols can change each tone’s phase and amplitude. The radio converts digital samples to an electrical signal and drives the antenna. Here one tone uses two opposite phases. The receiver compares each interval against a reference to recover the bits.

**Ethernet · Basic**
With a copper Ethernet cable, the adapter changes the voltage across twisted pairs of wires. Those changes travel along the cable to a receiver. It measures the difference between the wires to recover the data.

**Ethernet · Advanced**
The Ethernet physical layer maps coded data to electrical signals. A differential receiver compares the two wires in a pair, helping reject noise picked up by both. The coding and number of pairs in use depend on the Ethernet standard.

[Keysight · OFDM and phase modulation in wireless LANs](https://www.keysight.com/content/dam/keysight/en/doc/gate/application-notes/5990-9697.pdf#page=23) · [Analog Devices · From digital samples to radio](https://developer.analog.com/docs/system-level/tools/pluto/users/understanding/) · [IBM Redbooks · TCP/IP and wireless LANs](https://www.redbooks.ibm.com/redbooks/pdfs/gg243376.pdf#page=424) · [Texas Instruments · Copper Ethernet signaling](https://www.ti.com/lit/an/snla107a/snla107a.pdf#page=3)

### 9. Across the room by radio.

**Basic**
The access point listens for a frame, checks it for damage and can send back a short acknowledgment. If the laptop hears nothing, it can try again. That acknowledgment only confirms the trip across the room.

**Advanced**
An 802.11 transmitter competes for airtime. The access point decodes the signal and checks the frame. Missing acknowledgments can trigger local retries. WPA protects this wireless hop separately from TLS. With Ethernet, the cable carries the signal to a switch instead.

**Ethernet · Basic**
In our home network the Ethernet cable plugs into a switch built into the router. The switch reads the destination hardware address and forwards the frame toward the gateway.

**Ethernet · Advanced**
A switch learns source hardware addresses on its ports and uses the destination address to forward a frame. In this example the switch and IP gateway share a box. A full-duplex Ethernet link can send and receive simultaneously.

[IBM Redbooks · TCP/IP and wireless LANs](https://www.redbooks.ibm.com/redbooks/pdfs/gg243376.pdf#page=424) · [RFC 826 · Address resolution](https://www.rfc-editor.org/rfc/rfc826) · [Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/) · [Texas Instruments · Copper Ethernet signaling](https://www.ti.com/lit/an/snla107a/snla107a.pdf#page=3)

### 10. Out of your home network.

**Basic**
The router forwards packets toward your internet provider. In this IPv4 example, network address translation (NAT) lets several devices share one public IP address.

**Advanced**
The IPv4 gateway records a mapping, rewrites the source address and port and updates checksums. The mapping directs returning packets to your computer. A carrier can translate again. Globally routed IPv6 usually needs no such translation.

[RFC 3022 · Traditional NAT and NAPT](https://www.rfc-editor.org/rfc/rfc3022) · [Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/)

### 11. The first mile of fiber.

**Basic**
At a fiber connection, a small box called an ONT converts data into optical signals. Light carries the bits to your internet service provider (ISP), which connects your neighborhood to larger networks.

**Advanced**
An optical network terminal (ONT) sends light over an access network that can share fiber through passive splitters. The ISP aggregates traffic and routes it onward. Cable and cellular access work differently. A question about Tokyo can still be served nearby.

[Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/) · [Nokia · Passive optical networks](https://www.nokia.com/asset/f/212651/#page=4) · [TeleGeography · Submarine cable map](https://www.submarinecablemap.com/)

## Internet

### 12. A series of local decisions.

**Basic**
Each router reads a destination IP address and chooses the next hop. Networks exchange routes using BGP. Your traffic might cross an ocean or stay in the same city.

**Advanced**
BGP advertises reachable prefixes between networks. Peering, paid transit and routing policy shape the available paths. Routers typically match the longest destination prefix in a forwarding table. Replies can take another path. A DNS reply gives Chrome an address for the next connection.

[RFC 4271 · Interdomain routing with BGP](https://www.rfc-editor.org/rfc/rfc4271) · [Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/) · [TeleGeography · Submarine cable map](https://www.submarinecablemap.com/)

### 13. A private connection.

**Basic**
For a new HTTPS connection, Chrome checks the service’s certificate and agrees on encryption keys. Routers can still see where packets go, but they can’t read the words inside.

**Advanced**
HTTP/2 typically uses TCP and TLS. HTTP/3 uses QUIC over UDP with an integrated TLS handshake. In a full certificate-based TLS 1.3 exchange, Chrome checks the chain, hostname and proof of key possession. Both ends derive traffic keys. The service can now read the request and check your session.

[RFC 8446 · TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446) · [RFC 9114 · HTTP/3](https://www.rfc-editor.org/rfc/rfc9114) · [RFC 9000 · QUIC streams](https://www.rfc-editor.org/rfc/rfc9000)

### 14. What if a packet goes missing?

**Basic**
Now the HTTP request can travel inside encrypted packets over the links we just saw. TCP or QUIC detects missing data and sends it again. The receiving application reads an ordered stream.

**Advanced**
HTTP messages and packet boundaries rarely align. TCP tracks byte sequence numbers, acknowledgments and retransmissions. QUIC acknowledges packet numbers and can resend stream ranges in new packets. A gap on one stream needn’t block unrelated streams. Try dropping one of four ranges.

[RFC 9293 · TCP reliability](https://www.rfc-editor.org/rfc/rfc9293) · [RFC 9000 · QUIC streams](https://www.rfc-editor.org/rfc/rfc9000)

## Servers

### 15. Who’s asking?

**Basic**
An edge server opens the encrypted request. The service can check your session, your right to access this chat and whether you’ve sent too many requests. It can reject the request before a model sees it.

**Advanced**
An ingress proxy can terminate TLS and forward the request over another protected connection. Authentication identifies you. Authorization checks access to the supplied chat ID and model. A rate limiter can return HTTP 429. Separate services may perform these checks.

[RFC 9110 · HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110) · [RFC 6265 · HTTP cookies](https://www.rfc-editor.org/rfc/rfc6265) · [RFC 6585 · Rate limiting](https://www.rfc-editor.org/rfc/rfc6585)

### 16. The cloud has an address.

**Basic**
The service needs a place to run the model. Inside a data center, racks of servers draw power, move heat into cooling systems and exchange data over high-speed links.

**Advanced**
Private links can carry work from the edge to a distant compute cluster. Switches connect racks, while fast local interconnects link accelerators. Available power, cooling and model placement constrain where the work runs. This facility is illustrative.

[Google · Data center infrastructure](https://datacenters.google/discover-more/photo-gallery/) · [NVIDIA · H100 architecture](https://www.nvidia.com/en-us/data-center/h100/)

### 17. One request, many servers.

**Basic**
A load balancer directs work to an available application server. That server coordinates the chat, fetches the right conversation and prepares a separate request for the model.

**Advanced**
Here the load balancer chooses the healthy replica with the least outstanding work. Other policies consider affinity or geography. The app can check content policy, select a model or return an error. Scheduling GPU work happens separately. A request ID can link logs across hops.

[AWS · Load balancing](https://aws.amazon.com/what-is/load-balancing/) · [OpenAI API · Conversation state and context windows](https://platform.openai.com/docs/guides/conversation-state)

## Context

### 18. More than your message.

**Basic**
The app builds the context the model can use. It combines your question with system or developer instructions, selected chat history and descriptions of available tools. Your login cookie stays outside.

**Advanced**
The app selects messages and tool schemas, then formats roles for the chosen model. System instructions guide behavior, the developer sets defaults and an earlier user message supplies a preference. A schema describes how to ask for a reading. The actual weather still needs a source.

[OpenAI API · Message roles and instructions](https://platform.openai.com/docs/guides/prompt-engineering) · [Hugging Face · Chat templates](https://huggingface.co/docs/transformers/chat_templating) · [OpenAI API · Function calling](https://platform.openai.com/docs/guides/function-calling)

### 19. What can fit inside?

**Basic**
A model’s context window has a size limit. The app may keep recent turns, summarize older ones or search saved material for relevant passages. A detail left out might never reach the model.

**Advanced**
Retrieval can rank authorized passages by keywords or embedding similarity. The app may remove duplicates and count tokens repeatedly to leave room for output. Retrieved text can be stale. This example needs no document search. Try dropping the earlier unit preference.

[OpenAI API · Conversation state and context windows](https://platform.openai.com/docs/guides/conversation-state) · [OpenAI API · File search](https://platform.openai.com/docs/guides/tools-file-search)

### 20. From words to IDs.

**Basic**
A tokenizer splits the formatted input into pieces called tokens and maps each to an ID. A token can include a space or cover only part of a word. Watch the same text take fewer IDs as pieces merge.

**Advanced**
A chat template marks roles and turn boundaries. Here we isolate your message. Our byte-pair encoder starts with IDs 0–255 and assigns IDs to merged pairs in a fixed order. Production tokenizers often learn merge ranks, pre-split text and reserve special control tokens.

[Hugging Face · Chat templates](https://huggingface.co/docs/transformers/chat_templating) · [Hugging Face · Byte-pair encoding](https://huggingface.co/learn/llm-course/en/chapter6/5)

## Inference

### 21. Waiting for a GPU.

**Basic**
The model service may queue the token IDs. A scheduler can group several requests into a batch so a graphics processor (GPU) works on them together. Your conversation stays separate.

**Advanced**
Continuous batching lets new requests join between decode steps. Schedulers budget tokens and memory for cached attention data. Paged allocation can reduce fragmentation. Our queue admits three requests per round with equal service times, ignoring priority and cache locality.

[Kwon et al. · PagedAttention and LLM serving](https://arxiv.org/abs/2309.06180) · [NVIDIA · Prefill and decoding](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/)

### 22. The first pass through the model.

**Basic**
Each token ID selects a list of numbers called an embedding. GPUs process many positions together through layers of a transformer. This first pass over the input is called prefill.

**Advanced**
Embedding lookup and position information give the transformer an ordered input. Attention and feed-forward blocks use learned weights, residual connections and normalization. Many matrix operations run in parallel. Large models can split tensors or layers across accelerators. The weights stay fixed.

[Vaswani et al. · Attention Is All You Need](https://arxiv.org/abs/1706.03762) · [NVIDIA · H100 architecture](https://www.nvidia.com/en-us/data-center/h100/) · [NVIDIA · Prefill and decoding](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/)

### 23. Which pieces matter here?

**Basic**
Attention lets a position mix information from itself and earlier positions. Select a word. Later words are masked, so they can’t contribute to that position even though the GPU processes the prompt together.

**Advanced**
Each position produces a query, key and value per head. Query–key dot products are scaled by the square root of the key dimension. After masking future positions, softmax gives weights for mixing values. These illustrative word scores show one head and can’t fully explain a prediction.

[Vaswani et al. · Attention Is All You Need](https://arxiv.org/abs/1706.03762) · [Hugging Face · Key and value caching](https://huggingface.co/docs/transformers/en/cache_explanation)

### 24. One choice changes the next.

**Basic**
The model scores possible next tokens. A decoding rule chooses one, then the model uses that new token to predict again. Raising temperature spreads the odds across more choices.

**Advanced**
The output layer produces logits. We divide three example logits by temperature and apply softmax. Sampling draws from those probabilities. Greedy decoding takes the highest score. A key–value cache can reuse earlier attention work. Even the likeliest continuation can be wrong.

[Hugging Face · Generation settings](https://huggingface.co/docs/transformers/en/main_classes/text_generation) · [Hugging Face · Key and value caching](https://huggingface.co/docs/transformers/en/cache_explanation) · [NVIDIA · Prefill and decoding](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/)

## Tools

### 25. A request within the request.

**Basic**
Training alone can’t reveal the current weather. The model can generate a structured tool call. The app checks it, runs an approved weather lookup and receives a report. Turn off the tool to compare.

**Advanced**
A schema defines the tool and arguments. The model may take several decode steps to propose a call. A runtime checks the city and permissions, invokes the function with a timeout and matches the result by call ID. The runtime owns the network access.

[OpenAI API · Function calling](https://platform.openai.com/docs/guides/function-calling)

### 26. Back through the model.

**Basic**
With a tool, the app adds the report to the context and asks the model to continue. Without a report, the assistant should say what it can’t check. Neither path retrains the model.

**Advanced**
The app adds the result as tokens. An exact cached prefix can let the model prefill only the new suffix. Otherwise it processes the full prompt again. Decoding still has to generate the answer, combining the reading with your preference. Real lookups can fail or need another turn.

[OpenAI API · Function calling](https://platform.openai.com/docs/guides/function-calling) · [vLLM · Automatic prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)

## Response

### 27. Before the last word is ready.

**Basic**
The service turns generated tokens into text and can stream small updates back over HTTPS. In this example you can start reading sooner, even though both delivery modes finish together.

**Advanced**
A Fetch client can read a streaming POST response incrementally. A server-sent event may carry several tokens. A byte chunk can split a UTF-8 character or an event, so the client keeps decoder state and assembles complete events. Buffering and safety checks affect timing.

[OpenAI API · Streaming responses](https://platform.openai.com/docs/guides/streaming-responses) · [MDN · Reading a response stream](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams)

### 28. How does the reply find you?

**Basic**
The first words can already be on their way home while the model writes more. Routers forward the packets back to your network. Your adapter puts the incoming data in memory. Chrome reads the reply on the connection it opened earlier.

**Advanced**
Return traffic can follow a different route. A gateway using address translation looks up the existing mapping. The adapter can use DMA to fill receive buffers. The transport and TLS layers recover ordered, authenticated bytes for the correct HTTP stream. Rendering can overlap all of this.

[Cloudflare · Routing and IP packets](https://www.cloudflare.com/learning/network-layer/what-is-routing/) · [RFC 3022 · Traditional NAT and NAPT](https://www.rfc-editor.org/rfc/rfc3022) · [Linux kernel · DMA and network buffers](https://docs.kernel.org/6.7/core-api/dma-api-howto.html) · [RFC 9293 · TCP reliability](https://www.rfc-editor.org/rfc/rfc9293) · [RFC 9000 · QUIC streams](https://www.rfc-editor.org/rfc/rfc9000) · [RFC 8446 · TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446) · [MDN · Reading a response stream](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams)

### 29. From bytes to pixels.

**Basic**
Chrome receives the updates. JavaScript adds the new text to the page. The browser works out where the letters go, paints them and combines layers for your display.

**Advanced**
New text can change line breaks. Style and layout determine geometry, paint records drawing operations, raster workers produce tiles and the compositor assembles a frame. Chrome can batch several updates. A busy main thread can delay visible text after bytes arrive.

[Chrome · Layout, paint and compositing](https://developer.chrome.com/blog/inside-browser-part3) · [MDN · Reading a response stream](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams)

### 30. The last pixel lights up.

**Basic**
Generation ends on a stop signal, a limit or cancellation. The app finishes the message. Your next question starts another trip, with as much of this conversation as the app chooses to include.

**Advanced**
Aborting Fetch stops the client stream. Cancellation must propagate to release server resources. Completed and interrupted replies can have different persistence policies. The service may store turns under a conversation ID and select only some of them for the next prompt.

[OpenAI API · Conversation state and context windows](https://platform.openai.com/docs/guides/conversation-state) · [MDN · Aborting Fetch and streams](https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort) · [Hugging Face · Generation settings](https://huggingface.co/docs/transformers/en/main_classes/text_generation)
