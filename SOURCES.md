# Sources

This site is an original teaching page. The sources below were used for facts and orientation only. Their wording, structure, and visuals were not copied.

There is no single canonical “what happens when you type into ChatGPT” resource comparable to [alex/what-happens-when](https://github.com/alex/what-happens-when) for typing `google.com`. The journey is spread across a few strong pieces: one series covers the full request path, and others go deep on the model, the network, or the browser stream.

## Recovery note

The first research chat was “Ai request lifecycle architecture.” Its surviving answer lists the sources in the next section, then cuts off in the Wes Kennedy row. Later text from that chat, including any sources after that row, could not be recovered. The later site-build chat searched further and added the sources in the following sections.

## Found in the first research chat

### Comparison

- [alex/what-happens-when](https://github.com/alex/what-happens-when)  
  Used only as the benchmark for a canonical “what happens when you type google.com” explainer. It is not a source about ChatGPT internals.

### Closest end-to-end matches

- [Trackr.Live inference series](https://www.trackr.live/artificial-intelligence/inference/)  
  Called the best full-journey map and the deepest end-to-end writeup found. The first chat described it as a seven-phase series that follows one message from Enter through the edge, gateway, chat template, prefill, token loop, streaming, tool loops, and the latency the user actually feels. Coverage noted: client, edge, gateway, prompt building, scheduling, prefill, decode, streaming, tools, TTFT/TPOT.

- [Cisco: A Day in the Life of a Prompt](https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/mass-scale-infrastructure/day-in-the-life-of-a-prompt.html)  
  Keystroke, internet, edge, API gateway, tokenizer, GPU fabric, and the stream back. Rated strong on networking and the data-center path.

- [ByteByteGo: What Actually Happens When You Press Send](https://blog.bytebytego.com/p/what-actually-happens-when-you-press)  
  HTTPS, context, tokens, generation, streaming, tools, safety, and memory. Rated an accessible product-level overview.

- [howaiworks.dev](https://howaiworks.dev/)  
  Tokens, chat templates, attention, and KV cache. Interactive, layered, with widgets.

- [howaiworks.dev: the inference stack from API to GPU](https://howaiworks.dev/inference-stack/)  
  Named in the same first-chat table cell as the howaiworks.dev homepage.

- [Wes Kennedy: LLM Inference](https://wes.today/series/inference/)  
  Starts at “what happens when you send a message,” then goes into tokens, embeddings, prefill/decode, tools, and memory. This is the last source visible before the first-chat answer was truncated.

## Found later, while building the first site

The first site-build chat was told the earlier writeup was truncated and to search further if a layer was thin. It re-read the Cisco paper and searched Trackr.Live plus streaming documentation.

### Trackr.Live phase pages

These are the phase pages of the series the first chat named. Phases 1, 2, 3, and 5 were returned by that later search. Phases 4, 6, and 7 belong to the same series; their URLs were confirmed when this document was compiled, because the chats recorded the series without those three links.

- [Phase 1 — From Enter Key to Datacenter](https://www.trackr.live/artificial-intelligence/inference/from-enter-key-to-datacenter/)  
  Client capture, validation, conversation assembly, JSON, auth, DNS, and TLS. Then the edge: TLS termination, DDoS protection, WAF, rate limiting, and routing. Then the API gateway: authentication, authorization, quota, billing pre-check, schema validation, optional moderation, model routing, prompt-cache lookup, tracing, and admission to the scheduler.

- [Phase 2 — Building the Prompt](https://www.trackr.live/artificial-intelligence/inference/building-the-prompt/)  
  Chat templating, system-prompt injection, tool schemas, tokenization, special tokens, and context-window enforcement. The later search snippet called this clerical work the part that most often produces wrong-but-confident outputs.

- [Phase 3 — Scheduling and Prefill](https://www.trackr.live/artificial-intelligence/inference/scheduling-and-prefill/)  
  Prefill as one parallel forward pass, continuous batching, prefix caching, and KV-cache allocation. The compute-bound half of a request.

- [Phase 4 — The Per-Token Loop](https://www.trackr.live/artificial-intelligence/inference/per-token-loop/)  
  Decode: one token at a time, logit processing, sampling, and the KV-cache write. The memory-bound half of a request.

- [Phase 5 — Streaming Back and Rendering](https://www.trackr.live/artificial-intelligence/inference/streaming-and-rendering/)  
  Detokenization, streaming transport, output-side moderation, tool-call interception, and client-side rendering.

- [Phase 6 — Tool Loops, Termination, and What the User Actually Feels](https://www.trackr.live/artificial-intelligence/inference/tool-loops-and-latency/)  
  Tool loops, termination, billing, and the latency model: time to first token versus time per output token.

- [Phase 7 — The Inside Is Not Universal](https://www.trackr.live/artificial-intelligence/inference/architectures-dense-moe-ssm-diffusion/)  
  Dense decoder-only models, mixture-of-experts, state-space hybrids, and diffusion language models behind the same chat endpoint.

### Streaming and latency documentation

- [OpenAI: Streaming API responses](https://developers.openai.com/api/docs/guides/streaming-responses)  
  Streaming with `stream=true` over server-sent events. Chat Completions chunks carry `delta` content and end with `data: [DONE]`. The Responses API uses typed events such as `response.output_text.delta` and `response.completed`.

- [OpenAI: Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization)  
  Time to first token, end-to-end latency, p50/p95, tokens per second after the first text event, and streaming so a reader can start before generation finishes.

- [OpenAI Cookbook: How to stream completions](https://raw.githubusercontent.com/openai/openai-cookbook/main/examples/How_to_stream_completions.ipynb)  
  Notebook showing `stream=True` on chat completions or completions. The search snippet’s timing example had the first token after about 0.1 seconds, then later tokens about every 0.01–0.02 seconds, while the full requests took about 4 to 5 seconds.

- [Azure AI Gateway Labs: Stream responses and count every token](https://azure.github.io/aigateway/labs/23-streaming-responses/)  
  `stream: true` returns `text/event-stream`. Chunks can include prompt filter results, role, content deltas, finish, optional usage, and `data: [DONE]`. Notes `x-accel-buffering: no` so proxies do not hold the stream, and warns that some chunks have an empty `choices` array.

- [OpenAI: Chat Completions streaming events](https://developers.openai.com/api/reference/resources/chat/subresources/completions/streaming-events/)  
  `chat.completion.chunk` fields, including `delta`, `finish_reason`, and optional `usage` when `stream_options.include_usage` is set. Usage appears on the last chunk. An interrupted stream may omit that final usage chunk.

## Names mentioned inside the Cisco paper

The later read of the Cisco white paper named products and systems without separate source pages being collected for them. They are listed here only as names that appeared in that paper:

- Edge and CDN: Cloudflare, Akamai
- API gateways: Kong, Apigee, AWS API Gateway, NGINX / NGINX Plus, Envoy Proxy
- Model routers: LiteLLM, OpenRouter, Azure AI Gateway, AWS Bedrock routing, LangDB, Portkey, Azure AI Model Router, Databricks Model Serving router
- Serving stacks: vLLM, Hugging Face TGI, TensorRT-LLM / NVIDIA NIM, DeepSpeed-Inference, Ray Serve, SGLang, LMDeploy
- Tokenizers: Hugging Face Tokenizers, SentencePiece, OpenAI tiktoken
- Safety and post-processing: OpenAI Moderation API, NVIDIA NeMo Guardrails, Azure Content Safety, Anthropic Constitutional AI filters
- Telemetry: OpenTelemetry, Prometheus, Splunk
- GPU fabric: NVLink, InfiniBand, RDMA over Ethernet

## What this site does not claim

The lesson describes a typical ChatGPT-style path, not the unpublished internals of any one company. Token splits, probabilities, and the streamed reply on the page are teaching illustrations, not live model output.
