# From Send to Reply

A plain-language lesson in what happens from the moment someone types a message in a ChatGPT-style app until the reply appears.

The site is static HTML, CSS, and JavaScript. It is meant to be published with GitHub Pages from the repository root.

## View locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## What the page teaches

The path is split into stations a reader can keep closed or open:

1. Typing stays on your device
2. Crossing the internet
3. The front door of the service
4. The briefing packet
5. Tokenization
6. The model’s next-piece guess
7. Prefill and decode
8. Streaming the reply

Each station starts with a headline and a one-sentence takeaway. Opening a station reveals a fuller explanation, a diagram or small demo, and optional engineering notes. The tokenizer and streamed reply on this site are teaching approximations, not a live model.

## Sources

The research sources behind the lesson are listed in [SOURCES.md](SOURCES.md).

## GitHub Pages

This repository does not turn Pages on by itself. After the site is on the default branch, Pages can be enabled in the repository settings, with the source set to the root of that branch.
