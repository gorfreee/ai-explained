# Working on AI Explained

- Work in gorfreee/ai-explained. The owner explicitly authorizes direct commits and pushes to main for this project. Sync with the latest main, preserve concurrent changes and verify the remote result. Do not open pull requests for this project.
- GitHub is the source of truth. Do not create, update or deploy a ChatGPT Site. Use local browser checks and the repository’s existing GitHub Pages setup.
- Read [the product direction](docs/vision.md) before changing the experience. Distinguish the owner's goals from provisional design choices.
- Keep this a static site with relative paths. For story or reference changes run `node scripts/transcript.js`. Run `node scripts/assets.js` after script or style edits. Run `node --test` and check desktop, mobile, keyboard navigation and reduced motion when changing interactions.

- Current phase: maintain the documentation-first [knowledge base](docs/knowledge/README.md) and [learning journeys](docs/knowledge/journeys.md). Keep the existing visual prototype parked unless the owner explicitly asks to resume website/visual design. The standalone knowledge reading preview is permitted solely to review the docs.
- Edit the Markdown as source of truth; regenerate and validate the plain preview with `node scripts/knowledge.js` and `node scripts/knowledge.js --check`. Keep concept IDs stable and check prerequisites, related concepts and journey references. The knowledge base must be independent of older prototype files and documentation; use direct authoritative source links instead. Do not change the legacy transcript or application merely to match the provisional knowledge architecture. Follow the [editorial standards](docs/knowledge/working-guide.md).
