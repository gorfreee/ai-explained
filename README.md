# From Send to Reply

An interactive explainer of what happens from the moment someone types a message in a ChatGPT-style app until the reply appears.

The site is static HTML, CSS, and JavaScript. It is meant to be published with GitHub Pages from the repository root.

## View locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## What the page teaches

The journey is split into layers a reader can keep collapsed or open:

1. The browser and typing
2. Sending the request over the internet
3. Reaching the servers
4. System prompts and conversation context
5. Tokenization
6. Inside the model
7. Inference
8. How the reply streams back

Each layer starts with a plain-language takeaway. Opening a layer reveals a fuller explanation, an optional technical section, and a small interactive demo. The tokenizer and streamed reply on this site are teaching approximations, not a live model.

## GitHub Pages

This repository does not turn Pages on by itself. After the site is on the default branch, Pages can be enabled in the repository settings, with the source set to the root of that branch.
