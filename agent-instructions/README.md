# Agent Instructions

Instructions and reference that let a coding agent build UI with yk21-web: the system's components, classes, tokens and icons, custom styles only for placement, and an explicit question to you whenever a design is missing.

The folder ships inside the `yk21.web` package, so after `npm install yk21.web` it sits at `node_modules/yk21.web/agent-instructions/` and always matches the installed version.

## Contents

| Path | Holds |
|---|---|
| `INSTRUCTIONS.md` | The rules and workflow the agent follows |
| `SKILL.md` | The same entry point as a Claude skill |
| `check.mjs` | A checker for raw colours, shadows, gradients, uppercase, unknown classes and icons, icon libraries, emoji and unlabelled icon buttons |
| `reference/index.md` | Catalogue of every component and layout, linking to its file |
| `reference/components/`, `reference/layouts/` | One file per item: what it is, usage notes, and each showcase example as HTML, Angular and Vue |
| `reference/setup.md` | Loading the styles, fonts, icons and framework components |
| `reference/tokens.md` | Colour and scale tokens for custom styles |
| `reference/icons.md` | Icon names |
| `reference/exports.md` | Angular exports with their selectors, and Vue exports |
| `reference/classes.txt` | Every class the system defines or emits |

## Connecting an Agent

Pick the file your agent reads. Each option points at the installed package, so updating `yk21.web` updates the instructions too.

### Claude Code

Add one line to the project's `CLAUDE.md`. Claude Code reads the file it imports:

```
@node_modules/yk21.web/agent-instructions/INSTRUCTIONS.md
```

Or, to load it only for UI work, copy `SKILL.md` to `.claude/skills/yk21-web/SKILL.md`.

### GitHub Copilot

Create `.github/instructions/yk21-web.instructions.md`:

```
---
applyTo: "**/*.{html,vue,ts,tsx,jsx,css,scss}"
---
This project's UI uses the yk21-web design system. Before any UI or styling work, read node_modules/yk21.web/agent-instructions/INSTRUCTIONS.md and follow it.
```

Or add the same sentence to `.github/copilot-instructions.md`. For Copilot features that can't open files, paste the whole of `INSTRUCTIONS.md` there instead.

### AGENTS.md, Cursor and Others

Add the same sentence to `AGENTS.md`, or to a rule file such as `.cursor/rules/yk21-web.mdc`. Paste `INSTRUCTIONS.md` in full where the agent can't read project files.

## Running the Checker

```
node node_modules/yk21.web/agent-instructions/check.mjs src
```

Pass the folders that hold the project's source. Errors break a rule and make it exit with code 1; warnings need a look. It needs only Node.

## Source

`INSTRUCTIONS.md`, `SKILL.md`, `check.mjs`, this file and `reference/setup.md` are written by hand. The rest of `reference/` is generated from the showcase, the docs and the built stylesheet by `npm run agent-docs` in the yk21-web repository, so it always matches the showcase.
