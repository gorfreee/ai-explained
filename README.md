# AI Explained · From click to answer

Follow a question about the weather from the mechanical switch under a mouse button to the pixels of a streamed answer. The experience has 26 stops across eight chapters. Switch between Basic, Intermediate and Advanced anywhere. Each level keeps the complete route.

[Product direction](docs/vision.md) · [Reading transcript](docs/transcript.md) · [Evidence and simulation boundaries](SOURCES.md) · [Contribution workflow](AGENTS.md)

## Try it

Choose Madrid in the opening message. In Context, set Fahrenheit. The fictional weather result becomes 79°F. Shorten the history to omit that preference and the app defaults to 26°C. Disable the tool and the assistant can no longer cite a current reading.

Scroll, use the left and right arrow keys, or jump through All steps. A URL fragment such as `#dns`, `#gpu` or `#stream` identifies a stop. Experiment state is local to the page and resets on reload.

## Run locally

From the repository root, run `python3 -m http.server 8080` and open http://localhost:8080/. No build, package installation, API keys, analytics or remote model calls are required. The root is suitable for GitHub Pages. Work directly on main.

## Maintain

| File | Responsibility |
| --- | --- |
| [story.js](js/story.js) | Chapters, stable step IDs, three explanations per step and per-step citations |
| [visuals.js](js/visuals.js) | Hardware annotations, SVG diagrams and experiment controls |
| [model.js](js/model.js) | Local byte-pair encoder, probability calculations and simulated weather |
| [app.js](js/app.js) | Scroll position, chapter navigation, shared state and playback |
| [styles.css](css/styles.css) | Art direction, responsive layout and motion preferences |
| [art](art) | AI-generated conceptual equipment stills, compressed as WebP |

Run `node scripts/transcript.js` after editing the story. Run `node --test` from the root with a current Node.js version. Check direct links, both tool paths, navigation, depth switching, keyboard access, motion preferences and narrow screens in a browser.

Inter and IBM Plex Mono are self-hosted. The immersive experience uses JavaScript. The transcript is a reading alternative.
