// Each stop has the same address at both reading depths.
// Sources document public mechanisms, not a reconstruction of any provider.
const chapters = ['Device','Local network','Internet','Servers','Context','Inference','Tools','Response'];
const sources = {
  switch: ['Razer · Mechanical contacts and optical switches','https://www.razer.com/newsroom/press-releases/the-razer-viper-elevates-esports-with-optical-switches'],
  hid: ['Microsoft · Mouse and keyboard HID clients','https://learn.microsoft.com/en-us/windows-hardware/drivers/hid/keyboard-and-mouse-hid-client-drivers'],
  chrome: ['Chrome · Input events and hit testing','https://developer.chrome.com/blog/inside-browser-part4'],
  click: ['MDN · The click event','https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event'],
  fetch: ['MDN · Fetch, bodies and credentials','https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch'],
  cookie: ['RFC 6265 · HTTP cookies','https://www.rfc-editor.org/rfc/rfc6265'],
  http: ['RFC 9110 · HTTP semantics','https://www.rfc-editor.org/rfc/rfc9110'],
  pool: ['Chromium · Network stack','https://www.chromium.org/developers/design-documents/network-stack/'],
  dns: ['Cloudflare · DNS resolution','https://www.cloudflare.com/learning/dns/what-is-dns/'],
  wifi: ['IBM Redbooks · TCP/IP and wireless LANs','https://www.redbooks.ibm.com/redbooks/pdfs/gg243376.pdf#page=424'],
  arp: ['RFC 826 · Address resolution','https://www.rfc-editor.org/rfc/rfc826'],
  nat: ['RFC 3022 · Traditional NAT and NAPT','https://www.rfc-editor.org/rfc/rfc3022'],
  route: ['Cloudflare · Routing and IP packets','https://www.cloudflare.com/learning/network-layer/what-is-routing/'],
  pon: ['Nokia · Passive optical networks','https://www.nokia.com/asset/f/212651/#page=4'],
  cable: ['TeleGeography · Submarine cable map','https://www.submarinecablemap.com/'],
  bgp: ['RFC 4271 · Interdomain routing with BGP','https://www.rfc-editor.org/rfc/rfc4271'],
  tls: ['RFC 8446 · TLS 1.3','https://www.rfc-editor.org/rfc/rfc8446'],
  quic: ['RFC 9000 · QUIC streams','https://www.rfc-editor.org/rfc/rfc9000'],
  h3: ['RFC 9114 · HTTP/3','https://www.rfc-editor.org/rfc/rfc9114'],
  tcp: ['RFC 9293 · TCP reliability','https://www.rfc-editor.org/rfc/rfc9293'],
  limit: ['RFC 6585 · Rate limiting','https://www.rfc-editor.org/rfc/rfc6585'],
  dc: ['Google · Data center infrastructure','https://datacenters.google/discover-more/photo-gallery/'],
  balance: ['AWS · Load balancing','https://aws.amazon.com/what-is/load-balancing/'],
  instructions: ['OpenAI API · Message roles and instructions','https://platform.openai.com/docs/guides/prompt-engineering'],
  state: ['OpenAI API · Conversation state and context windows','https://platform.openai.com/docs/guides/conversation-state'],
  retrieval: ['OpenAI API · File search','https://platform.openai.com/docs/guides/tools-file-search'],
  template: ['Hugging Face · Chat templates','https://huggingface.co/docs/transformers/chat_templating'],
  bpe: ['Hugging Face · Byte-pair encoding','https://huggingface.co/learn/llm-course/en/chapter6/5'],
  batch: ['Kwon et al. · PagedAttention and LLM serving','https://arxiv.org/abs/2309.06180'],
  cache: ['vLLM · Automatic prefix caching','https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/'],
  gpu: ['NVIDIA · H100 architecture','https://www.nvidia.com/en-us/data-center/h100/'],
  attention: ['Vaswani et al. · Attention Is All You Need','https://arxiv.org/abs/1706.03762'],
  kv: ['Hugging Face · Key and value caching','https://huggingface.co/docs/transformers/en/cache_explanation'],
  inference: ['NVIDIA · Prefill and decoding','https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/'],
  sample: ['Hugging Face · Generation settings','https://huggingface.co/docs/transformers/en/main_classes/text_generation'],
  tool: ['OpenAI API · Function calling','https://platform.openai.com/docs/guides/function-calling'],
  sse: ['OpenAI API · Streaming responses','https://platform.openai.com/docs/guides/streaming-responses'],
  streams: ['MDN · Reading a response stream','https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams'],
  paint: ['Chrome · Layout, paint and compositing','https://developer.chrome.com/blog/inside-browser-part3'],
  abort: ["MDN · Aborting Fetch and streams","https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort"],
  ethernet: ["Texas Instruments · Copper Ethernet signaling","https://www.ti.com/lit/an/snla107a/snla107a.pdf#page=3"],
  usb: ["Linux kernel · USB transfers and completion","https://docs.kernel.org/6.2/driver-api/usb/URB.html"],
  irq: ["Microsoft · Interrupt service routines","https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/introduction-to-interrupt-service-routines"],
  dma: ["Linux kernel · DMA and network buffers","https://docs.kernel.org/6.7/core-api/dma-api-howto.html"],
  modulation: ["Keysight · OFDM and phase modulation in wireless LANs","https://www.keysight.com/content/dam/keysight/en/doc/gate/application-notes/5990-9697.pdf#page=23"],
  antenna: ["Analog Devices · From digital samples to radio","https://developer.analog.com/docs/system-level/tools/pluto/users/understanding/"]
};

const story = [];
function stopAt(chapter,id,topic,title,basic,advanced,refs) {
  story.push({chapter,id,topic,title,copy:[basic,advanced],refs:refs.split(' ')});
}

stopAt(0,'click','The mouse','It starts with|a click.',
  'Press Send. A tiny switch closes under your finger. Follow that electrical signal through Chrome, across the internet and inside an AI model.',
  'A mechanical switch can bounce as it closes. Firmware filters those rapid transitions, then reports a stable button state to a USB receiver. Releasing it changes the state again. Optical mice can also use a light beam to sense button travel.',
  'switch hid');

stopAt(0,'cpu','CPU and memory','How does the CPU|hear a click?',
  'Your question is already in memory. The computer’s USB controller puts a tiny button report there too, then alerts the processor (CPU). The CPU runs instructions that read the report. At this point it’s just a button change.',
  'The host schedules USB transfers. In this example the controller uses direct memory access (DMA) to write a report into a RAM buffer. An interrupt signals completion. A CPU core runs a short handler and the driver can finish processing later. The typed text lives in a separate browser buffer.',
  'usb irq dma hid');

stopAt(0,'input','Operating system','A signal becomes|an event.',
  'The mouse reports a button press and release to the computer. The operating system sends those events to Chrome, where your pointer is resting over Send.',
  'Our USB receiver presents a Human Interface Device (HID). Its report descriptor tells the driver which bits mean button state and motion. The OS already tracks the pointer. Window hit testing and pointer capture help determine which app gets the event.',
  'hid chrome');

stopAt(0,'chrome','Chrome renderer','Which button|did you hit?',
  'Chrome checks what’s under your pointer. When you press and release on Send, the page gets a click event. Its JavaScript can now read the text and show your message immediately.',
  'The renderer hit-tests the page to find a target. A busy main thread can delay dispatch. Events can pass through capture and bubbling phases. Our form handler prevents navigation, draws a chat bubble and calls Fetch asynchronously. The bubble can appear before the server receives anything.',
  'chrome click fetch');

stopAt(0,'request','HTTP request','What leaves|the browser?',
  'The app prepares an HTTP POST request. Its body carries your message and a conversation ID. Chrome can include a session cookie so the service can recognize you.',
  'Fetch supplies a URL, method, headers and JSON body. On this same-origin request, Chrome attaches an eligible session cookie. An HttpOnly cookie can travel with the request even though page scripts can’t read it. Other clients use bearer tokens. The model needs neither secret.',
  'fetch cookie http');

stopAt(1,'dns','DNS resolution','Where is the|service?',
  'Chrome checks for a usable connection. If it needs a new one and has no saved address, it asks DNS for the server’s IP address. That lookup uses the hostname, not your weather question.',
  'Reusing a connection can skip both lookup and handshake. Otherwise a recursive resolver may answer from cache or follow referrals to find A or AAAA records. The query itself needs a network path. We’ll trace that path once, then reuse it for the encrypted chat.',
  'pool dns');

stopAt(1,'adapter','Network adapter','From memory|to the network card.',
  'For a distant destination, your computer usually chooses the home router as its next stop. The operating system queues a packet in memory. A driver tells the network adapter where to find it so the adapter can prepare a local delivery called a frame.',
  'A route selects an interface and next hop. For IPv4, ARP can resolve the gateway’s hardware address. In one common design the driver posts a transmit descriptor with a buffer address and length. The adapter reads the bytes using DMA. Software and firmware can share frame assembly.',
  'dma route arp wifi');

stopAt(1,'antenna','Laptop antenna','How do bits|cross the air?',
  'The Wi-Fi radio turns groups of bits into tiny changes in a wave. An electric current oscillates in the laptop’s antenna, sending a radio wave across the room. A receiving antenna picks up a faint electrical copy. Flip a bit to see the wave change.',
  'Modern Wi-Fi splits coded data across many tones using OFDM. Symbols can change each tone’s phase and amplitude. The radio converts digital samples to an electrical signal and drives the antenna. Here one tone uses two opposite phases. The receiver compares each interval against a reference to recover the bits.',
  'modulation antenna wifi ethernet');

stopAt(1,'wifi','Wi-Fi · 802.11','Across the room|by radio.',
  'The access point listens for a frame, checks it for damage and can send back a short acknowledgment. If the laptop hears nothing, it can try again. That acknowledgment only confirms the trip across the room.',
  'An 802.11 transmitter competes for airtime. The access point decodes the signal and checks the frame. Missing acknowledgments can trigger local retries. WPA protects this wireless hop separately from TLS. With Ethernet, the cable carries the signal to a switch instead.',
  'wifi arp route ethernet');

stopAt(1,'router','Home gateway','Out of your|home network.',
  'The router forwards packets toward your internet provider. In this IPv4 example, network address translation (NAT) lets several devices share one public IP address.',
  'The IPv4 gateway records a mapping, rewrites the source address and port and updates checksums. The mapping directs returning packets to your computer. A carrier can translate again. Globally routed IPv6 usually needs no such translation.',
  'nat route');

stopAt(1,'isp','Internet provider','The first mile|of fiber.',
  'At a fiber connection, a small box called an ONT converts data into optical signals. Light carries the bits to your internet service provider (ISP), which connects your neighborhood to larger networks.',
  'An optical network terminal (ONT) sends light over an access network that can share fiber through passive splitters. The ISP aggregates traffic and routes it onward. Cable and cellular access work differently. A question about Tokyo can still be served nearby.',
  'route pon cable');

stopAt(2,'routing','Global routing','A series of|local decisions.',
  'Each router reads a destination IP address and chooses the next hop. Networks exchange routes using BGP. Your traffic might cross an ocean or stay in the same city.',
  'BGP advertises reachable prefixes between networks. Peering, paid transit and routing policy shape the available paths. Routers typically match the longest destination prefix in a forwarding table. Replies can take another path. A DNS reply gives Chrome an address for the next connection.',
  'bgp route cable');

stopAt(2,'tls','HTTPS · TLS','A private|connection.',
  'For a new HTTPS connection, Chrome checks the service’s certificate and agrees on encryption keys. Routers can still see where packets go, but they can’t read the words inside.',
  'HTTP/2 typically uses TCP and TLS. HTTP/3 uses QUIC over UDP with an integrated TLS handshake. In a full certificate-based TLS 1.3 exchange, Chrome checks the chain, hostname and proof of key possession. Both ends derive traffic keys. The service can now read the request and check your session.',
  'tls h3 quic');

stopAt(2,'packets','Transport','What if a packet|goes missing?',
  'Now the HTTP request can travel inside encrypted packets over the links we just saw. TCP or QUIC detects missing data and sends it again. The receiving application reads an ordered stream.',
  'HTTP messages and packet boundaries rarely align. TCP tracks byte sequence numbers, acknowledgments and retransmissions. QUIC acknowledges packet numbers and can resend stream ranges in new packets. A gap on one stream needn’t block unrelated streams. Try dropping one of four ranges.',
  'tcp quic');

stopAt(3,'edge','Edge and gateway','Who’s|asking?',
  'An edge server opens the encrypted request. The service can check your session, your right to access this chat and whether you’ve sent too many requests. It can reject the request before a model sees it.',
  'An ingress proxy can terminate TLS and forward the request over another protected connection. Authentication identifies you. Authorization checks access to the supplied chat ID and model. A rate limiter can return HTTP 429. Separate services may perform these checks.',
  'http cookie limit');

stopAt(3,'campus','Data center','The cloud has|an address.',
  'The service needs a place to run the model. Inside a data center, racks of servers draw power, move heat into cooling systems and exchange data over high-speed links.',
  'Private links can carry work from the edge to a distant compute cluster. Switches connect racks, while fast local interconnects link accelerators. Available power, cooling and model placement constrain where the work runs. This facility is illustrative.',
  'dc gpu');

stopAt(3,'balance','Server infrastructure','One request,|many servers.',
  'A load balancer directs work to an available application server. That server coordinates the chat, fetches the right conversation and prepares a separate request for the model.',
  'Here the load balancer chooses the healthy replica with the least outstanding work. Other policies consider affinity or geography. The app can check content policy, select a model or return an error. Scheduling GPU work happens separately. A request ID can link logs across hops.',
  'balance state');

stopAt(4,'context','System prompt','More than|your message.',
  'The app builds the context the model can use. It combines your question with system or developer instructions, selected chat history and descriptions of available tools. Your login cookie stays outside.',
  'The app selects messages and tool schemas, then formats roles for the chosen model. System instructions guide behavior, the developer sets defaults and an earlier user message supplies a preference. A schema describes how to ask for a reading. The actual weather still needs a source.',
  'instructions template tool');

stopAt(4,'memory','Retrieval and limits','What can|fit inside?',
  'A model’s context window has a size limit. The app may keep recent turns, summarize older ones or search saved material for relevant passages. A detail left out might never reach the model.',
  'Retrieval can rank authorized passages by keywords or embedding similarity. The app may remove duplicates and count tokens repeatedly to leave room for output. Retrieved text can be stale. This example needs no document search. Try dropping the earlier unit preference.',
  'state retrieval');

stopAt(4,'tokens','Tokenization','From words|to IDs.',
  'A tokenizer splits the formatted input into pieces called tokens and maps each to an ID. A token can include a space or cover only part of a word. Watch the same text take fewer IDs as pieces merge.',
  'A chat template marks roles and turn boundaries. Here we isolate your message. Our byte-pair encoder starts with IDs 0–255 and assigns IDs to merged pairs in a fixed order. Production tokenizers often learn merge ranks, pre-split text and reserve special control tokens.',
  'template bpe');

stopAt(5,'queue','Inference scheduler','Waiting for|a GPU.',
  'The model service may queue the token IDs. A scheduler can group several requests into a batch so a graphics processor (GPU) works on them together. Your conversation stays separate.',
  'Continuous batching lets new requests join between decode steps. Schedulers budget tokens and memory for cached attention data. Paged allocation can reduce fragmentation. Our queue admits three requests per round with equal service times, ignoring priority and cache locality.',
  'batch inference');

stopAt(5,'gpu','Embeddings and prefill','The first pass|through the model.',
  'Each token ID selects a list of numbers called an embedding. GPUs process many positions together through layers of a transformer. This first pass over the input is called prefill.',
  'Embedding lookup and position information give the transformer an ordered input. Attention and feed-forward blocks use learned weights, residual connections and normalization. Many matrix operations run in parallel. Large models can split tensors or layers across accelerators. The weights stay fixed.',
  'attention gpu inference');

stopAt(5,'attention','Causal attention','Which pieces|matter here?',
  'Attention lets a position mix information from itself and earlier positions. Select a word. Later words are masked, so they can’t contribute to that position even though the GPU processes the prompt together.',
  'Each position produces a query, key and value per head. Query–key dot products are scaled by the square root of the key dimension. After masking future positions, softmax gives weights for mixing values. These illustrative word scores show one head and can’t fully explain a prediction.',
  'attention kv');

stopAt(5,'decode','Next-token prediction','One choice|changes the next.',
  'The model scores possible next tokens. A decoding rule chooses one, then the model uses that new token to predict again. Raising temperature spreads the odds across more choices.',
  'The output layer produces logits. We divide three example logits by temperature and apply softmax. Sampling draws from those probabilities. Greedy decoding takes the highest score. A key–value cache can reuse earlier attention work. Even the likeliest continuation can be wrong.',
  'sample kv inference');

stopAt(6,'tools','Tool execution','A request within|the request.',
  'Training alone can’t reveal the current weather. The model can generate a structured tool call. The app checks it, runs an approved weather lookup and receives a report. Turn off the tool to compare.',
  'A schema defines the tool and arguments. The model may take several decode steps to propose a call. A runtime checks the city and permissions, invokes the function with a timeout and matches the result by call ID. The runtime owns the network access.',
  'tool');

stopAt(6,'resume','Second model turn','Back through|the model.',
  'With a tool, the app adds the report to the context and asks the model to continue. Without a report, the assistant should say what it can’t check. Neither path retrains the model.',
  'The app adds the result as tokens. An exact cached prefix can let the model prefill only the new suffix. Otherwise it processes the full prompt again. Decoding still has to generate the answer, combining the reading with your preference. Real lookups can fail or need another turn.',
  'tool cache');

stopAt(7,'stream','Response streaming','Before the last|word is ready.',
  'The service turns generated tokens into text and can stream small updates back over HTTPS. In this example you can start reading sooner, even though both delivery modes finish together.',
  'A Fetch client can read a streaming POST response incrementally. A server-sent event may carry several tokens. A byte chunk can split a UTF-8 character or an event, so the client keeps decoder state and assembles complete events. Buffering and safety checks affect timing.',
  'sse streams');

stopAt(7,'return','Return path','How does the reply|find you?',
  'The first words can already be on their way home while the model writes more. Routers forward the packets back to your network. Your adapter puts the incoming data in memory. Chrome reads the reply on the connection it opened earlier.',
  'Return traffic can follow a different route. A gateway using address translation looks up the existing mapping. The adapter can use DMA to fill receive buffers. The transport and TLS layers recover ordered, authenticated bytes for the correct HTTP stream. Rendering can overlap all of this.',
  'route nat dma tcp quic tls streams');

stopAt(7,'paint','Chrome rendering','From bytes|to pixels.',
  'Chrome receives the updates. JavaScript adds the new text to the page. The browser works out where the letters go, paints them and combines layers for your display.',
  'New text can change line breaks. Style and layout determine geometry, paint records drawing operations, raster workers produce tiles and the compositor assembles a frame. Chrome can batch several updates. A busy main thread can delay visible text after bytes arrive.',
  'paint streams');

stopAt(7,'reply','End of the turn','The last pixel|lights up.',
  'Generation ends on a stop signal, a limit or cancellation. The app finishes the message. Your next question starts another trip, with as much of this conversation as the app chooses to include.',
  'Aborting Fetch stops the client stream. Cancellation must propagate to release server resources. Completed and interrupted replies can have different persistence policies. The service may store turns under a conversation ID and select only some of them for the next prompt.',
  'state abort sample');
// The local medium can be changed at either end of this hop.
story.find(s=>s.id==='antenna').wired=[
  'With a copper Ethernet cable, the adapter changes the voltage across twisted pairs of wires. Those changes travel along the cable to a receiver. It measures the difference between the wires to recover the data.',
  'The Ethernet physical layer maps coded data to electrical signals. A differential receiver compares the two wires in a pair, helping reject noise picked up by both. The coding and number of pairs in use depend on the Ethernet standard.'
];
story.find(s=>s.id==='wifi').wired=[
  'In our home network the Ethernet cable plugs into a switch built into the router. The switch reads the destination hardware address and forwards the frame toward the gateway.',
  'A switch learns source hardware addresses on its ports and uses the destination address to forward a frame. In this example the switch and IP gateway share a box. A full-duplex Ethernet link can send and receive simultaneously.'
];
if (typeof module !== 'undefined') module.exports = {chapters,story,sources};
