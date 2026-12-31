# AI Explained

## Current phase: technology knowledge base

The interactive AI-chat prototype is parked while we organize the knowledge and learning journeys first. The wider aim is to explain technology end to end to curious readers and people building products with AI.

- [Knowledge base overview and concept catalog](docs/knowledge/README.md)
- [Learning journeys](docs/knowledge/journeys.md) — J03 is the first complete pilot, with a Basic/Advanced walkthrough and 31 developed concept entries
- [Architecture choices](docs/knowledge/architecture-choices.md)
- [Plain reading preview on GitHub Pages](https://gorfreee.github.io/ai-explained/docs/knowledge/)
- [Editorial standards and working direction](docs/knowledge/working-guide.md)
- [Curriculum audit and coverage](docs/knowledge/curriculum-audit.md)

Edit the Markdown in `docs/knowledge/`, then run `node scripts/knowledge.js` to validate references and regenerate the standalone preview (`node scripts/knowledge.js --check` checks without writing). Commit directly to main. No PRs.

## Parked prototype · How an AI chat works

Follow a question about the weather from the mechanical switch under a mouse button to the pixels of a streamed answer. The experience has 53 stops across nine chapters. Switch between Basic and Advanced anywhere. Each level keeps the complete route.

[Product direction](docs/vision.md) · [Evidence and simulation boundaries](SOURCES.md) · [Contribution workflow](AGENTS.md)

## Try it

Explore opens a nine-chapter map. Play the route for a guided overview, zoom and pan to a landmark or select one to inspect a single stop. Use the outline on desktop, or expand chapters in All steps on any screen. Read switches to continuous scrolling at the current step. Arrow keys move between chapters on the map and steps elsewhere. Escape returns from an individual stop to the map.

Try [the CPU](https://gorfreee.github.io/ai-explained/#focus/cpu) and advance the transfer three times. At [the antenna](https://gorfreee.github.io/ai-explained/#focus/antenna), flip one bit and watch which part of the waveform changes. Compare the same hop over copper Ethernet.

Inspect the [UTF-8 bytes](https://gorfreee.github.io/ai-explained/#focus/binary) of the curly apostrophe and step forward to see its first byte in DRAM. The radio and optical examples use independent sample data. Compare [matrix multiplication](https://gorfreee.github.io/ai-explained/#focus/multiply), [incremental decoding](https://gorfreee.github.io/ai-explained/#focus/detokenize) and [display subpixels](https://gorfreee.github.io/ai-explained/#focus/display).

Choose Madrid in the opening message. In Context, set Fahrenheit. The fictional weather result becomes 79°F. Shorten the history to omit that preference and the app defaults to 26°C. Disable the tool and the assistant can no longer cite a current reading.

URL fragments such as `#gpu`, `#focus/gpu` and `#map/gpu` open the reader, individual stop and overview respectively. Experiment state is local to the page and resets on reload.

## Run locally

From the repository root, run `python3 -m http.server 8080` and open http://localhost:8080/. No build, package installation, API keys, analytics or remote model calls are required. The root is suitable for GitHub Pages. Work directly on main.

## Maintain

| File | Responsibility |
| --- | --- |
| [story.js](js/story.js) | Chapters, stable step IDs, two explanations per step and per-step citations |
| [experiments.js](js/experiments.js) | Interactive demonstrations, shared selections and teaching diagrams |
| [visuals.js](js/visuals.js) | Hardware annotations, SVG diagrams and experiment controls |
| [model.js](js/model.js) | Local byte-pair encoder, probability calculations and simulated weather |
| [explorer.js](js/explorer.js) | Map layout, playback, zoom, panning and chapter outline |
| [atlas-art.js](js/atlas-art.js) | Inline SVG landmarks for the map |
| [explorer.css](css/explorer.css) | Map and focused step layouts |
| [app.js](js/app.js) | Scroll position, chapter navigation, shared state and playback |
| [styles.css](css/styles.css) | Art direction, responsive layout and motion preferences |
| [art](art) | AI-generated conceptual equipment stills, compressed as WebP |

Run `node scripts/transcript.js` after editing the story. Run `node scripts/assets.js` after script or style changes to refresh the cache versions. Run `node --test` from the root with a current Node.js version. Check direct links, both tool paths, navigation, depth switching, keyboard access, motion preferences and narrow screens in a browser.

Inter and IBM Plex Mono are self-hosted. The immersive experience uses JavaScript.

Open [layout checks](tests/layout.html) on the HTTP server and press Run layout checks to exercise the map, step navigation, experiments and reader across four viewport sizes. The viewport buttons also allow manual inspection.
