# Working guide and decisions

## Current phase

- Build the concept catalog and journey outlines first. The legacy visual experience remains in the repository as a parked prototype.
- The intended reader is technologically curious, potentially a business-oriented founder or someone building with AI, not necessarily a programmer.
- Explain mechanisms and relationships so that readers can reason about technologies, regardless of vendor.
- Keep the two depths: Basic and Advanced. No third level is planned.
- The original AI-chat lifecycle remains a core integration journey, but not the scope boundary for all teaching.
- Work directly on main. Keep the GitHub repository as source of truth. No PRs; no ChatGPT Site.
- This is a working proposal; do not treat curriculum groupings or journey names as final product requirements.

## How to maintain a concept

Use a permanent domain-prefixed ID (e.g. WEB-02). Give it one canonical definition and concise explanations at both depths, plus direct prerequisites. Prefer a recognizable technology name over a catchy label. Keep concepts separable enough that another journey can reuse one without duplicating unrelated material. Link to evidence and examples during lesson expansion, rather than adding vendor names merely for familiarity.

If a concept moves between categories, preserve its ID and update indexes. If it is merged or retired, leave a reference or mapping. A proposed new journey should list the IDs it uses; add a concept to the catalog only if the existing concepts cannot express it clearly. Prerequisites should describe dependency, not chronological ordering in every implementation.

For a new lesson, ask: What is this? Why is it needed? What enters and leaves it? What component implements it? When could it be skipped or replaced? How can the learner tell it worked?

## Evidence and boundaries

The initial catalog is an authored conceptual outline, not a fully source-verified reference or platform setup guide. The existing [source index](../../SOURCES.md) and [AI-chat transcript](../transcript.md) are starting points for device, networking, browser, inference and streaming details. Do not automatically carry over simulation details as real system behavior.

During the next expansion, attach authoritative references to individual concepts: protocol standards for networking (e.g. relevant RFCs); browser/platform documentation for web behavior; OS and computer architecture references for physical computing; provider docs for examples of deployment and databases; primary research papers and technical model documentation for AI. Verify actual vendor capabilities, product versions, APIs, plans and prices at the time of writing. Prefer vendor-neutral mechanisms and explicitly labeled examples. Do not claim access to proprietary product internals.

## Potential content to add later

- Practical labs: observe a browser request, inspect a local network, run a small static site, inspect a Git diff, build an API with sample data, evaluate an AI feature.
- Focused glossary with aliases and common misconceptions, generated from the concept catalog if useful.
- A mapping from the previous transcript's 53 stops to the new catalog, allowing the detailed content to be migrated without loss.
- Dedicated topic expansion for mobile apps, distributed systems, data engineering, non-LLM AI, infrastructure-as-code and payments, when it helps the reader's goals.

## Open editorial decisions for discussion

- How much physical electronics should Basic teach before moving to software and networks?
- Should a first-time visitor take a single recommended route or choose among use cases? The knowledge structure permits either.
- How ambitious should Advanced be: mechanism-level understanding only, or hands-on technical exercises with selected code and protocols?
- Do we want a concrete reference project alongside abstract concepts (e.g. a booking application), or multiple examples?
- How much of app development outside the web should become core, rather than an optional branch?
- What is the depth boundary for AI beyond LLMs, including model training and other modalities?

## Review and publication

The Markdown files are authoritative. A standalone reading preview under this folder is generated from them for easy review on the existing GitHub Pages site; it is not a visual redesign and should be regenerated after editing the catalog. Keep the preview independent of the legacy application.

Review content for duplicated concepts, missing prerequisites, correct boundaries between mechanisms, claims presented at the right level, and unnecessary implementation detail. Expand a small number of lessons at a time after the structure has been refined with the owner.
