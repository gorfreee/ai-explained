// Each stop has the same address at both reading depths.
// Sources document public mechanisms, not a reconstruction of any provider.
const chapters = ['Device','Protocols','Local network','Internet','Servers','Context','Inference','Tools','Response'];
const chapterTitles = [
  'Computer hardware and input processing', 'Browser and network protocols',
  'Local network and signal transmission', 'Internet infrastructure',
  'Data centers and backend systems', 'Context preparation and tokenization',
  'AI model architecture and inference', 'External tools and reasoning',
  'Response transmission and rendering'
];
const sources = {
  encoding: ['MDN · TextEncoder and UTF-8','https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder'],
  cmos: ['Computation Structures · Transistors and gates','https://computationstructures.org/notes/cmos/notes.html'],
  dram: ['Computation Structures · DRAM cells','https://computationstructures.org/lectures/lectures.pdf#page=393'],
  optical: ['Fiber Optic Association · Transmitters and receivers','https://www.thefoa.org/tech/ref/appln/transceiver.html'],
  multiply: ['NVIDIA · Matrix multiplication','https://docs.nvidia.com/deeplearning/performance/pdf/Matrix-Multiplication-Background-User-Guide.pdf'],
  scaling: ['vLLM · Parallelism and scaling','https://docs.vllm.ai/en/latest/serving/parallelism_scaling/'],
  reasoning: ['OpenAI API · Reasoning models','https://developers.openai.com/api/docs/guides/reasoning'],
  safety: ['OpenAI API · Safety practices','https://developers.openai.com/api/docs/guides/safety-best-practices'],
  scanout: ['Linux DRM · Display buffers','https://docs.kernel.org/next/gpu/drm-uapi.html'],
  light: ['US Department of Energy · OLED technology','https://www.energy.gov/cmei/ssl/oled-basics'],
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

stopAt(0,'click',"Mouse electronics","Mouse button|and switch",
  "Your question is already in the chat box. Press Send. A switch closes and the mouse’s controller reports a change in button state. Releasing the button produces another change.",
  "A mechanical switch can bounce as it closes. Firmware filters those rapid transitions, then reports a stable button state to a USB receiver. Releasing it changes the state again. Optical mice can also use a light beam to sense button travel.",
  'switch hid');

stopAt(0,'cpu',"CPU and RAM","USB transfer|to memory",
  "Your question is already in memory. The computer’s USB controller puts a tiny button report there too, then alerts the processor (CPU). The CPU runs instructions that read the report. At this point it’s just a button change.",
  "The host schedules USB transfers. In this example the controller uses direct memory access (DMA) to write a report into a RAM buffer. An interrupt signals completion. A CPU core runs a short handler and the driver can finish processing later. The typed text lives in a separate browser buffer.",
  'usb irq dma hid');

stopAt(0,'logic',"Processor logic","Reading the|button bit",
  "The processor runs a driver instruction to check the button. Inside the chip, transistors act like tiny switches. Together they form logic gates that can test a single bit in the mouse report.",
  "In this example bit zero represents the left button. A bitwise AND with 00000001 keeps that bit and clears the others. Voltage ranges represent zero and one. A processor can implement this operation with many transistor gates working in parallel.",
  'cmos hid');

stopAt(0,'input',"Operating system","Input events|in the OS",
  "The mouse reports a button press and release to the computer. The operating system sends those events to Chrome, where your pointer is resting over Send.",
  "Our USB receiver presents a Human Interface Device (HID). Its report descriptor tells the driver which bits mean button state and motion. The OS already tracks the pointer. Window hit testing and pointer capture help determine which app gets the event.",
  'hid chrome');

stopAt(0,'chrome',"Chrome renderer","Click handling|in Chrome",
  "Chrome checks what’s under your pointer. When you press and release on Send, the page gets a click event. Its JavaScript can now read the text and show your message immediately.",
  "The renderer hit-tests the page to find a target. A busy main thread can delay dispatch. Events can pass through capture and bubbling phases. Our form handler prevents navigation, draws a chat bubble and calls Fetch asynchronously. The bubble can appear before the server receives anything.",
  'chrome click fetch');

stopAt(0,'binary',"UTF-8 encoding","Text, bytes|and bits",
  "Chrome can now read the question. To send text, the app encodes characters as bytes. Each byte contains eight bits, each either 0 or 1. Select the curly apostrophe to see why one character can take several bytes.",
  "UTF-8 encodes Unicode code points in one to four bytes. W is U+0057 and takes one byte. The apostrophe ’ is U+2019 and takes three. The browser may store its original string differently. Here we inspect its outgoing UTF-8 representation.",
  'encoding fetch');

stopAt(0,'dram',"Physical memory","Storing bits|in RAM",
  "The question and the mouse report occupy separate areas of memory. In a common type of RAM, tiny cells store electrical charge. The memory circuit reads each cell as a zero or one and periodically restores its charge.",
  "In this simplified DRAM array a transistor connects a capacitor to a bit line. A sense amplifier detects a small voltage difference and restores the cell after reading it. Charge leaks over time, so rows need refresh. Actual bit layout and polarity vary.",
  'dram dma');

stopAt(1,'request',"Request and session","Creating an|HTTP request",
  "The app prepares an HTTP POST request. Its body carries your message and a conversation ID. Chrome can include a session cookie so the service can recognize you.",
  "Fetch supplies a URL, method, headers and JSON body. On this same-origin request, Chrome attaches an eligible session cookie. An HttpOnly cookie can travel with the request even though page scripts can’t read it. Other clients use bearer tokens. The model needs neither secret.",
  'fetch cookie http');

stopAt(1,'dns',"DNS resolution","Finding the|IP address",
  "Chrome first looks for an open connection it can reuse. If it needs a new one and has no saved address, it asks DNS for the service’s IP address. That lookup uses the hostname. Your question stays in the browser.",
  "Reusing a connection can skip both lookup and handshake. Otherwise a recursive resolver may answer from cache or follow referrals to find A or AAAA records. The query itself needs a network path. The next chapters illustrate the physical links shared by DNS and the encrypted chat.",
  'pool dns');

stopAt(1,'tls',"Transport security","Establishing|HTTPS",
  "For a new HTTPS connection, Chrome checks the service’s certificate and agrees on encryption keys. Routers can still see where packets go, but they can’t read the words inside.",
  "HTTP/2 typically uses TCP and TLS. HTTP/3 uses QUIC over UDP with an integrated TLS handshake. In a full certificate-based TLS 1.3 exchange, Chrome checks the chain, hostname and proof of key possession. Both ends derive traffic keys. The service can now read the request and check your session.",
  'tls h3 quic');

stopAt(1,'layers',"Protocol layers","Encapsulating|the request",
  "The browser protects the request with encryption. Transport information helps deliver the encrypted bytes, and an IP header tells routers where to send them. The network adapter adds a local wrapper called a frame.",
  "For HTTP/2, TLS records carry HTTP data over a TCP byte stream. HTTP/3 uses QUIC packets carried by UDP. IP adds source and destination addresses. A link frame encloses the IP packet for one hop. Record, segment and frame boundaries can differ.",
  'tls tcp h3 quic route');

stopAt(1,'packets',"Transport","Recovering|missing data",
  "The connection can carry your request across many packets. TCP or QUIC detects gaps and resends missing data. At the destination, the application reads the bytes of its stream in order. Next we follow one packet over the physical links.",
  "HTTP messages and packet boundaries rarely align. TCP tracks byte sequence numbers, acknowledgments and retransmissions. QUIC acknowledges packet numbers and can resend stream ranges in new packets. A gap on one stream needn’t block unrelated streams. Try dropping one of four ranges.",
  'tcp quic');

stopAt(2,'adapter',"Network adapter","Moving bytes|to the adapter",
  "For a distant destination, your computer usually chooses the home router as its next stop. The operating system queues a packet in memory. A driver tells the network adapter where to find it so the adapter can prepare a local delivery called a frame.",
  "A route selects an interface and next hop. For IPv4, ARP can resolve the gateway’s hardware address. In one common design the driver posts a transmit descriptor with a buffer address and length. The adapter reads the bytes using DMA. Software and firmware can share frame assembly.",
  'dma route arp wifi');

stopAt(2,'coding',"Signal processing","Encoding bits|for a link",
  "The adapter prepares bits for the physical link. For example, it can add extra information that helps the receiver recover from noise. Try changing a received bit and see how a simple code can recover the original.",
  "This teaching code sends three copies of each bit. A majority vote can correct one flipped copy per group. Wi-Fi uses more efficient codes and spreads coded bits across symbols. The example uses a sample pattern independent of the encrypted request.",
  'wifi modulation');

stopAt(2,'antenna',"Laptop antenna","Modulating a|radio signal",
  "The Wi-Fi radio turns groups of bits into tiny changes in a wave. An electric current oscillates in the laptop’s antenna, sending a radio wave across the room. A receiving antenna picks up a faint electrical copy. Flip a bit to see the wave change.",
  "Modern Wi-Fi splits coded data across many tones using OFDM. Symbols can change each tone’s phase and amplitude. The radio converts digital samples to an electrical signal and drives the antenna. Here one tone uses two opposite phases. The receiver compares each interval against a reference to recover the bits.",
  'modulation antenna wifi ethernet');

stopAt(2,'receiver',"Signal reception","Recovering bits|from radio",
  "A radio wave induces a tiny voltage in the receiving antenna. The receiver amplifies it and measures the wave against a reference to recover the transmitted pattern. Change the pattern at the antenna and compare the two ends.",
  "The receiver synchronizes to a known preamble, samples the waveform and estimates how the channel changed each tone. It uses those estimates to distinguish symbols. Here the sign of a single tone’s correlation with a reference distinguishes two ideal phases.",
  'modulation antenna wifi');

stopAt(2,'wifi',"Wi-Fi · 802.11","Checking a|Wi-Fi frame",
  "The access point listens for a frame, checks it for damage and can send back a short acknowledgment. If the laptop hears nothing, it can try again. That acknowledgment only confirms the trip across the room.",
  "An 802.11 transmitter competes for airtime. The access point decodes the signal and checks the frame. Missing acknowledgments can trigger local retries. WPA protects this wireless hop separately from TLS. With Ethernet, the cable carries the signal to a switch instead.",
  'wifi arp route ethernet');

stopAt(2,'router',"Home gateway","Forwarding at|the gateway",
  "The router forwards packets toward your internet provider. In this IPv4 example, network address translation (NAT) lets several devices share one public IP address.",
  "The IPv4 gateway records a mapping, rewrites the source address and port and updates checksums. The mapping directs returning packets to your computer. A carrier can translate again. Globally routed IPv6 usually needs no such translation.",
  'nat route');

stopAt(2,'optics',"Optical transmission","Converting bits|to light",
  "In this fibre connection, a transmitter varies the light from a laser. A glass core guides the light. A detector at the far end turns it back into an electrical signal so the receiver can recover the bits.",
  "This example uses two optical power levels for zero and one. A photodiode produces a current in response to received light. The receiver samples the signal and compares it with a threshold. Long-distance systems can also encode information in phase and polarization.",
  'optical pon');

stopAt(2,'isp',"Internet provider","Connecting|to the ISP",
  "At a fiber connection, a small box called an ONT converts data into optical signals. Light carries the bits to your internet service provider (ISP), which connects your neighborhood to larger networks.",
  "An optical network terminal (ONT) sends light over an access network that can share fiber through passive splitters. The ISP aggregates traffic and routes it onward. Cable and cellular access work differently. A question about Tokyo can still be served nearby.",
  'route pon cable');

stopAt(3,'routing',"Global routing","Routing between|networks",
  "Each router reads a destination IP address and chooses the next hop. Networks exchange routes using BGP. Your traffic might cross an ocean or stay in the same city.",
  "BGP advertises reachable prefixes between networks. Peering, paid transit and routing policy shape the available paths. Routers typically match the longest destination prefix in a forwarding table. Replies can take another path.",
  'bgp route cable');

stopAt(3,'forwarding',"Router hardware","Choosing an|output port",
  "At each router, a network port receives a frame. The router examines the destination address in the IP packet, chooses an outgoing port and puts the packet into a new frame for the next link.",
  "Forwarding hardware can look up an IP prefix, decrement the hop limit or TTL and enqueue the packet for transmission. The most specific matching prefix wins. Link addresses change at a routed hop while the protected application data can pass through unchanged.",
  'route bgp');

stopAt(3,'backbone',"Internet backbone","Long-distance|fibre links",
  "Large networks carry traffic between cities. Some exchange traffic directly. Others pay a network to carry it farther. If the destination is overseas, light may travel through a cable on the seabed.",
  "A BGP routing policy can prefer a peer or transit provider over a geographically shorter path. Submarine systems use optical fibres and can include powered amplifiers along the route. The city mentioned in your question has no bearing on the route shown here.",
  'bgp cable optical');

stopAt(4,'edge',"Edge and gateway","Checking access|at the gateway",
  "An edge server opens the encrypted request. The service can check your session, your right to access this chat and whether you’ve sent too many requests. It can reject the request before a model sees it.",
  "An ingress proxy can terminate TLS and forward the request over another protected connection. Authentication identifies you. Authorization checks access to the supplied chat ID and model. A rate limiter can return HTTP 429. Separate services may perform these checks.",
  'http cookie limit');

stopAt(4,'campus',"Data center","Power, cooling|and servers",
  "The service needs a place to run the model. Inside a data center, racks of servers draw power, move heat into cooling systems and exchange data over high-speed links.",
  "Private links can carry work from the edge to a distant compute cluster. Switches connect racks, while fast local interconnects link accelerators. Available power, cooling and model placement constrain where the work runs. This facility is illustrative.",
  'dc gpu');

stopAt(4,'balance',"Load balancing","Distributing|requests",
  "A load balancer directs work to an available application server. That server coordinates the chat, fetches the right conversation and prepares a separate request for the model.",
  "Here the load balancer chooses the healthy replica with the least outstanding work. Other policies consider affinity or geography. The app can check content policy, select a model or return an error. Scheduling GPU work happens separately. A request ID can link logs across hops.",
  'balance state');

stopAt(4,'backend',"Application server","Processing the|chat request",
  "The server’s network adapter writes incoming data into memory. The operating system makes it available to the chat application. CPU instructions read the request, load the conversation and select an available model.",
  "In this example the gateway forwards authenticated traffic over a private connection. The app reads the request from a socket, checks the conversation identifier and can apply content checks. Account permissions, user selection and availability can all affect model choice.",
  'dma tcp balance state safety');

stopAt(5,'context',"Roles and history","Assembling|model input",
  "The app builds the context the model can use. It combines your question with system or developer instructions, selected chat history and descriptions of available tools. Your login cookie stays outside.",
  "The app selects messages and tool schemas, then formats roles for the chosen model. System instructions guide behavior, the developer sets defaults and an earlier user message supplies a preference. A schema describes how to ask for a reading. The actual weather still needs a source.",
  'instructions template tool');

stopAt(5,'retrieval',"Optional retrieval","Searching saved|information",
  "If the question needs a saved document, the app can search accessible files and insert a relevant passage into the input. A saved city guide could describe the climate. Today’s weather still needs a recent observation.",
  "A retrieval system can compare keywords or numerical representations called embeddings, filter by access rights and rank passages. Retrieved passages consume context space and may be outdated. Our demonstration keeps a general climate note separate from live evidence.",
  'retrieval state');

stopAt(5,'memory',"Context window","Limiting the|context",
  "A model’s context window has a size limit. The app may keep recent turns, summarize older ones or search saved material for relevant passages. A detail left out might never reach the model.",
  "Retrieval can rank authorized passages by keywords or embedding similarity. The app may remove duplicates and count tokens repeatedly to leave room for output. Retrieved text can be stale. This example needs no document search. Try dropping the earlier unit preference.",
  'state retrieval');

stopAt(5,'tokens',"Tokenization","Converting text|to token IDs",
  "A tokenizer splits the formatted input into pieces called tokens and maps each to an ID. A token can include a space or cover only part of a word. Watch the same text take fewer IDs as pieces merge.",
  "A chat template marks roles and turn boundaries. Here we isolate your message. Our byte-pair encoder starts with IDs 0–255 and assigns IDs to merged pairs in a fixed order. Production tokenizers often learn merge ranks, pre-split text and reserve special control tokens.",
  'template bpe');

stopAt(5,'queue',"Inference scheduler","Scheduling|GPU work",
  "The model service may queue the token IDs. A scheduler can group several requests into a batch so a graphics processor (GPU) works on them together. Your conversation stays separate.",
  "Continuous batching lets new requests join between decode steps. Schedulers budget tokens and memory for cached attention data. Paged allocation can reduce fragmentation. Our queue admits three requests per round with equal service times, ignoring priority and cache locality.",
  'batch inference');

stopAt(6,'storage',"Model parameters","Loading model|weights",
  "Training produced large tables of numbers called weights. When a model starts up, the service can load these tables from storage into GPU memory. A running model can reuse them for many questions.",
  "Model files store tensors with shapes and numerical formats. Workers can load different parts into high-bandwidth memory. Weight storage depends on parameter count and precision. The running service also needs memory for temporary values and each request’s attention cache.",
  'gpu scaling attention');

stopAt(6,'parallel',"GPU hardware","Parallel GPU|operations",
  "A GPU has many processing units. By splitting large tables of numbers into small blocks, it can perform many multiplications and additions at once. These operations account for much of the work of running a model.",
  "A matrix kernel assigns output tiles to groups of threads. They can reuse input blocks from fast local memory while accumulating partial sums. Specialized units such as Tensor Cores perform blocks of multiply-add operations. The grid shows work distribution only.",
  'gpu multiply');

stopAt(6,'gpu',"Embeddings and prefill","Token vectors|and prefill",
  "Each token ID selects a list of numbers called an embedding. GPUs process many positions together through layers of a transformer. This first pass over the input is called prefill.",
  "Embedding lookup and position information give the transformer an ordered input. Attention and feed-forward blocks use learned weights, residual connections and normalization. Many matrix operations run in parallel. Large models can split tensors or layers across accelerators. The weights stay fixed.",
  'attention gpu inference');

stopAt(6,'position',"Position information","Representing|token order",
  "The same token gets the same starting vector wherever it appears. The model also needs information about where it occurs. One method adds a pattern of numbers that depends on the token’s position.",
  "The original transformer added sine and cosine patterns to the embedding. The example uses its first pair of coordinates with an illustrative starting vector. Other architectures rotate parts of the queries and keys so attention can depend on relative position.",
  'attention');

stopAt(6,'attention',"Causal attention","Combining|token information",
  "Attention lets a position mix information from itself and earlier positions. Select a word. Later words are masked, so they can’t contribute to that position even though the GPU processes the prompt together.",
  "Each position produces a query, key and value per head. Query–key dot products are scaled by the square root of the key dimension. After masking future positions, softmax gives weights for mixing values. These illustrative word scores show one head and can’t fully explain a prediction.",
  'attention kv');

stopAt(6,'multiply',"Learned transformations","Multiplying|matrices",
  "Each output value combines input numbers using learned weights. Multiply each input by its matching weight and add the products. Change the input to see how the same weights produce different results.",
  "For a row vector x and weight matrix W, output column j is the sum of xᵢ × Wᵢⱼ over input coordinates i. The same operation applies to many token rows together. Transformer projections use much larger matrices than this two-coordinate example.",
  'multiply attention');

stopAt(6,'blocks',"Transformer blocks","Repeating|transformer layers",
  "Each layer combines information across tokens with attention, then processes each position through a feed-forward neural network. Shortcuts add earlier values back in. The resulting vectors become the next layer’s input.",
  "This example uses a pre-normalized block. A normalized input passes through attention and a residual addition. Another normalization, a feed-forward network with a nonlinear activation and a second residual addition follow. Different layers usually have different learned weights.",
  'attention inference');

stopAt(6,'distributed',"Distributed inference","Sharing work|across GPUs",
  "A large model may use several GPUs. They can each compute part of the same operation and exchange results, or they can process different groups of layers in sequence.",
  "With tensor parallelism, a matrix can be partitioned across GPUs. In a row-partitioned projection, the workers sum partial outputs over a fast interconnect. Pipeline parallelism instead places successive groups of layers on different workers and passes activations between them.",
  'scaling gpu');

stopAt(6,'decode',"Next-token prediction","Scoring and|selecting tokens",
  "The model scores possible next tokens. A decoding rule chooses one, then the model uses that new token to predict again. Raising temperature spreads the odds across more choices.",
  "The output layer produces logits. We divide three example logits by temperature and apply softmax. Sampling draws from those probabilities. Greedy decoding takes the highest score. A key–value cache can reuse earlier attention work. Even the likeliest continuation can be wrong.",
  'sample kv inference');

stopAt(6,'kvstore',"Key and value cache","Reusing previous|attention data",
  "Once the model has read the question, it can save some of its work. For each new token it reuses earlier keys and values, the numbers attention uses to find and combine relevant information.",
  "During prefill each layer stores key and value vectors for the input positions. In a standard cached decode step only the new position needs new projections. Its query still attends to earlier positions. The cache grows as the sequence gets longer.",
  'kv cache inference');

stopAt(6,'generate',"Autoregressive generation","Repeating the|prediction step",
  "The selected token joins the input. The model now has a different sequence, so its next prediction can change. Repeating this process can produce a tool request or a written answer.",
  "Prefill produces the first next-token scores. Each subsequent decode step takes the chosen token and cached state, then produces new scores. The example replays a fixed sequence one teaching token at a time. Generation can end on a special token or a length limit.",
  'inference sample tool');

stopAt(7,'reasoning',"Optional computation","Additional|reasoning",
  "Some models use extra computation before they return text or ask for a tool. This can increase the wait before a visible answer. Even with extra computation, today’s weather still requires a source.",
  "Some systems generate internal reasoning tokens before visible output. They can consume time and part of the generation budget. The timeline illustrates possible allocations only. It displays no private reasoning and does not measure a particular service.",
  'reasoning');

stopAt(7,'tools',"Tool execution","Requesting|a weather tool",
  "Training alone can’t reveal the current weather. The model can generate a structured tool call specifying a function and a city. The app decides whether to execute it. Turn off the tool to compare.",
  "A schema defines the tool and arguments. The model may take several decode steps to propose a call. A runtime checks the city and permissions, invokes the function with a timeout and matches the result by call ID. The runtime owns the network access.",
  'tool');

stopAt(7,'execution',"Tool runtime","Running an|external lookup",
  "The chat application validates the proposed city and checks permission. If allowed, it sends a separate request to the weather service. The result can arrive, fail or time out.",
  "A runtime validates the arguments against a schema, authorizes access and handles deadlines. A real network lookup can repeat many earlier transport steps. The example uses a local weather fixture and attaches a call identifier to the result.",
  'tool fetch');

stopAt(7,'resume',"Second model turn","Incorporating|tool results",
  "With a tool, the app adds the report to the context and asks the model to continue. Without a report, the assistant should say what it can’t check. Neither path retrains the model.",
  "The app adds the result as tokens. An exact cached prefix can let the model prefill only the new suffix. Otherwise it processes the full prompt again. Decoding still has to generate the answer, combining the reading with your preference. Real lookups can fail or need another turn.",
  'tool cache');

stopAt(8,'detokenize',"Text decoding","Decoding tokens|into text",
  "The service converts generated token IDs back into pieces of text. A single token can contain only part of a character. The decoder may need to wait for more bytes before it can display that character.",
  "In our byte-based vocabulary each ID maps to one or more bytes. An incremental UTF-8 decoder buffers incomplete code points. A server may also check generated output and hold back text before it sends an update.",
  'bpe encoding streams safety');

stopAt(8,'stream',"Response streaming","Streaming the|response",
  "The service turns generated tokens into text and can stream small updates back over HTTPS. In this example you can start reading sooner, even though both delivery modes finish together.",
  "A Fetch client can read a streaming POST response incrementally. A server-sent event may carry several tokens. A byte chunk can split a UTF-8 character or an event, so the client keeps decoder state and assembles complete events. Buffering and safety checks affect timing.",
  'sse streams');

stopAt(8,'return',"Return network path","Receiving the|reply",
  "The first words can already be on their way home while the model writes more. Routers forward the packets back to your network. Your adapter puts the incoming data in memory. Chrome reads the reply on the connection it opened earlier.",
  "Return traffic can follow a different route. A gateway using address translation looks up the existing mapping. The adapter can use DMA to fill receive buffers. The transport and TLS layers recover ordered, authenticated bytes for the correct HTTP stream. Rendering can overlap all of this.",
  'route nat dma tcp quic tls streams');

stopAt(8,'paint',"Chrome rendering","Rendering text|in Chrome",
  "Chrome receives the updates. JavaScript adds the new text to the page. The browser works out where the letters go, paints them and combines layers for your display.",
  "New text can change line breaks. Style and layout determine geometry, paint records drawing operations, raster workers produce tiles and the compositor assembles a frame. Chrome can batch several updates. A busy main thread can delay visible text after bytes arrive.",
  'paint streams');

stopAt(8,'display',"Display hardware","Displaying|pixels as light",
  "A display controller reads the finished image and sends pixel values to the screen. In this example, red, green and blue OLED elements emit different amounts of light. Together they form the letters of the reply.",
  "The display engine scans a frame buffer and transmits pixel data with timing information. Panel electronics drive the emitters. This magnified letter uses a simplified RGB layout and no antialiasing. LCD panels instead modulate light from a backlight.",
  'scanout light paint');

stopAt(8,'reply',"Stopping and saving","Completing|the conversation",
  "Generation ends on a stop signal, a limit or cancellation. The app finishes the message. Your next question starts another trip, with as much of this conversation as the app chooses to include.",
  "Aborting Fetch stops the client stream. Cancellation must propagate to release server resources. Completed and interrupted replies can have different persistence policies. The service may store turns under a conversation ID and select only some of them for the next prompt.",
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

story.find(s=>s.id==='receiver').wired=[
  'At the other end of the cable, the receiver compares voltages on paired wires. The difference helps it distinguish symbols even when the same interference reaches both wires.',
  'A differential receiver responds to the voltage difference. The two-level example cancels equal interference on both wires. Real Ethernet receivers can also compensate for distortion, echo and interference between pairs.'
];
if (typeof module !== 'undefined') module.exports = {chapters,chapterTitles,story,sources};
