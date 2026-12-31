# Technology knowledge base

Curriculum v2 • December 2026

This is the documentation-first curriculum of AI Explained. The aim is to help a technologically curious person (including a business founder building with AI) understand the systems they use and make better decisions about systems they build. This is not a programming course or an exhaustive encyclopedia.

## How to explore

Start with J03, the first complete pilot: follow a real website load from URL to visible page, see each step at Basic or Advanced depth, and try the DevTools walkthrough. Its 31 supporting concepts have expanded explanations, short checks and sources. The other 85 concepts and seven journeys remain outlines for now.

Use the search bar in the reading preview (Ctrl/Command+K or /) to look across concept names, IDs, Basic and Advanced explanations, journey steps and supporting documents. Results link to the matching passage; filter by content type to narrow broad searches.

- **[Concept catalog](topics/01-devices.md)** — ten connected domains, each with short explanations at two depths.
- **[Learning journeys](journeys.md)** — ordered routes through the same concepts for specific questions and projects.
- **[Architecture choices](architecture-choices.md)** — what changes as a business website becomes a real application.
- **[Editorial working guide](working-guide.md)** — maintenance, scope, evidence and open decisions.
- **[Curriculum audit and coverage](curriculum-audit.md)** — scope, concept boundaries, changes and remaining gaps.

## Concept catalog

| Domain | Topics | Question it answers |
| --- | --- | --- |
| [01 · Devices and computation](topics/01-devices.md) | DEV | What is physically inside a computer or phone, and how does it represent and process information? |
| [02 · Operating systems and software](topics/02-software.md) | SW | How do programming languages, source code, runtimes and applications actually work? |
| [03 · Local networks](topics/03-networks.md) | NET | How does information move between two devices? |
| [04 · The internet](topics/04-internet.md) | INT | How does it get from one local network to another across the world? |
| [05 · The web and browsers](topics/05-web.md) | WEB | What are browsers, HTTP, HTML, CSS and JavaScript, and how do they work together? |
| [06 · Software delivery and cloud infrastructure](topics/06-build.md) | BUILD | How do source files, Git repositories and builds become a hosted website or application? |
| [07 · Backend systems and data](topics/07-backend.md) | DATA | How can an application remember things, enforce rules and serve many users? |
| [08 · Security and operations](topics/08-operations.md) | OPS | How do I keep the application safe, reliable and affordable? |
| [09 · Artificial intelligence](topics/09-ai.md) | AI | What is a model, how does it learn, and when is it useful? |
| [10 · LLM systems](topics/10-llms.md) | LLM | What happens inside an AI chat or an AI-powered service? |

## Two depths, not two copies

**Basic** explains what a component does, how it fits into the system and why a non-specialist should care. It still names the actual technology. **Advanced** extends the same concept with the real mechanism, constraints and trade-offs; it does not assume that the reader wants to become an expert in every engineering specialty.

**Scope** is independent of depth: Core concepts belong to the main curriculum for their domain; Extension concepts are optional branches for readers who want more detail or have a particular use case. Both receive Basic and Advanced explanations. Core does not mean every reader must study every concept.

Prerequisites are the minimum useful background, not a compulsory course order. For example, a reader following a website journey can learn what a browser is without first mastering CPU microarchitecture. A journey supplies the additional context and ordering for a particular story.

Each concept has a stable ID (e.g. DEV-02). Prerequisites are directional dependencies; Related links are useful connections that are not required beforehand. Journey steps refer to the same IDs in causal order and introduce context as needed. New journeys should reuse them; only create a new concept when there is a genuinely distinct idea worth teaching.

## A mental model to keep throughout

- **Represent:** what form is the information in (voltage, bits, bytes, packets, records, tokens)?
- **Execute:** which hardware or software is doing work?
- **Connect:** which interface, protocol or dependency joins the components?
- **Own:** who controls that component or data, and who is responsible if it fails?
- **Verify:** what evidence tells us that something worked, or how could it fail?

These five questions guide both depth levels. The catalog has 116 concepts across ten domains. The J03 pilot is developed and source-reviewed; the rest of the catalog is an outline. Check and Sources fields distinguish the developed entries without a separate status system.
