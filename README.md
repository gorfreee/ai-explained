# AI Explained

An interactive trip from Send to the last visible text of an AI reply. A single weather question connects eight chapters. Change the city, unit preference or tool access and follow the consequences. Chapters have shareable fragments such as `#tokens` and `#inference`.

## Run

Serve the repository root with `python3 -m http.server 8080` and visit http://localhost:8080/. GitHub Pages can serve the root directly. All assets use relative paths. No build, package installation, API keys, tracking or model calls.

Run `node --test` from the root with a current Node.js release. For browser QA, check the chapter menu, source dialog, keyboard navigation, motion toggle, byte merges, attention mask and both reply paths at wide and narrow widths.

## Edit

- `index.html` holds the article, source links, controls and chapter navigation.
- `css/styles.css` handles layout, scroll-linked transitions and reduced motion.
- `js/model.js` contains the small byte-pair encoder, softmax calculation and local weather fixtures.
- `js/app.js` connects the controls and handles progress, dialogs and playback.
- `art/` contains original AI-generated conceptual illustrations in WebP. Inter is subset locally under the SIL OFL. The monospace face is the original project's IBM Plex Mono.

## Scope

Read [Sources and simulation boundaries](SOURCES.md) for what is calculated, what is staged and what varies by provider. Text and technical notes are readable without JavaScript. The experiments require it.
