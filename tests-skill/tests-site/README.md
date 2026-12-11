# tests-site

A local catalog to browse `tests-skill`: the principles, the layers, the test types and the stacks. Read each file rendered or raw, and search across all of them.

It is only for viewing. `install.sh` copies `SKILL.md`, `principles.md`, `layers/`, `types/` and `stacks/` only, so `tests-site/` is never installed with the skill.

It is the `stack-site` of `stacks-skill` with routes for test types and principles added.

## How it Works

1. Vite reads `../principles.md`, `../SKILL.md`, `../layers/*.md`, `../types/*.md` and `../stacks/*.md` as raw text with `import.meta.glob`. Editing a file reloads the page.
2. A small markdown parser turns each file into typed blocks: headings, paragraphs, lists, tables and code.
3. A `Bad` or `Good` line before a code fence tags the code that follows it, so samples render with red and green badges.
4. Search splits every file into sections at the h2 and h3 headings. Every term must match, and title matches rank first.

## Features

* Catalog: a card for the principles, one per layer, one per test type and one per stack.
* Rendered view with syntax colors, line numbers, copy buttons and Bad vs Good badges.
* Markdown view: the raw file with line numbers, as the agent reads it.
* Search across every file. Press `/` to focus it.
* Sidebar and table of contents.

## Routes

| Route | What it shows |
|---|---|
| `#/` | Catalog |
| `#/?q=<terms>` | Search results |
| `#/principles` | The 41 principles, dos and don'ts with bad vs good tests |
| `#/rules` | `SKILL.md` rendered |
| `#/layers/$layerId` | One layer |
| `#/types/$typeId` | One test type |
| `#/stacks/$stackId` | One stack |

Add `?view=source` to any doc route for the raw markdown.

## Stack

Built with the `ts` stack: TypeScript 7.0.2, Bun 1.4.4, Vite 8.3.8, React 19.3.1, TanStack Router 1.x. No markdown library.

## Scripts

| Script | What it does |
|---|---|
| `./scripts/setup.sh` | Installs dependencies |
| `./scripts/start-all.sh` | Starts the site and prints its link |
| `./scripts/status.sh` | Shows the port as UP or DOWN |
| `./scripts/test-all.sh` | Unit tests, typecheck and production build |
| `./scripts/ui.sh` | Opens the site in the browser |
| `./scripts/stop-all.sh` | Stops the site |

The site runs on `http://localhost:5181` (`scripts/ports.env`).

## Publish

```bash
./scripts/test-all.sh
rm -rf ../../docs/tests-skill/catalog && mkdir -p ../../docs/tests-skill/catalog && cp -R dist/. ../../docs/tests-skill/catalog/
```
