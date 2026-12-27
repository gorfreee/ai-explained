# Working on AI Explained

- Work in gorfreee/ai-explained. Sync with the latest main, preserve concurrent changes, commit directly to main and verify the remote result. Do not open pull requests for this project.
- GitHub is the source of truth. Do not create, update or deploy a ChatGPT Site. Use local browser checks and the repository’s existing GitHub Pages setup.
- Read [the product direction](docs/vision.md) before changing the experience. Distinguish the owner's goals from provisional design choices.
- Keep this a static site with relative paths. For story or reference changes run `node scripts/transcript.js`. Run `node scripts/assets.js` after script or style edits. Run `node --test` and check desktop, mobile, keyboard navigation and reduced motion when changing interactions.
