# Subagents & MCP Setup Notes

## Subagents

- Subagents are specialized Claude instances stored as `.md` files in a project's `.claude/agents/` directory.
- Each agent has a system prompt, model preference, and tool restrictions defined in markdown frontmatter.
- Claude Code picks them up automatically — no config needed beyond placing the files.
- Agents can be invoked automatically (via workflows) or explicitly by asking Claude to use a specific one.

### Installed Subagents (uf-masa project)

Pulled from https://github.com/lst97/claude-code-sub-agents:
- `ui-designer.md` — UI layout, visual design, component styling
- `ux-designer.md` — User experience, flows, accessibility
- `frontend-developer.md` — Frontend implementation, component architecture
- `typescript-pro.md` — TypeScript patterns, type safety

Pulled from https://github.com/edmund-io/edmunds-claude-code:
- `learning-guide.md` — Learning and knowledge guidance

### How to add more agents

```
curl -o .claude\agents\<name>.md https://raw.githubusercontent.com/<user>/<repo>/main/agents/<path>/<name>.md
```

### Setting up a new repo for subagents

Before running `curl -o`, the `.claude/agents/` directory must exist. In a brand-new repository:

```bash
# 1. Create the agents folder
mkdir -p .claude/agents

# 2. Now curl commands will work
curl -o .claude/agents/ui-designer.md https://raw.githubusercontent.com/lst97/claude-code-sub-agents/main/agents/ui-designer.md

# 3. (Optional) Add a .gitkeep if you want Git to track the empty folder before adding agents
touch .claude/agents/.gitkeep
```

On Windows (CMD):
```cmd
mkdir .claude\agents
curl -o .claude\agents\ui-designer.md https://raw.githubusercontent.com/lst97/claude-code-sub-agents/main/agents/ui-designer.md
```

Without the directory in place first, `curl -o` will fail because the target path doesn't exist.

## MCP Servers

### Added to global ~/.claude.json:
- **context7** (`@upstash/context7-mcp`) — Provides access to up-to-date framework documentation (Astro, Tailwind, etc.) so agents give answers based on current APIs, not outdated ones.
- **playwright** (`@playwright/mcp@latest`) — Enables browser automation and testing. Can preview pages, run E2E tests, take screenshots.

### Considered but skipped:
- **sequential-thinking** — Extra reasoning layer; Claude already handles this well natively.
- **magic** (`@21st-dev/magic`) — UI component generation; requires a paid API key from 21st.dev.
- **filesystem** — Redundant; Claude Code already has full file access built in.
- **puppeteer** — Redundant if playwright is installed; they serve the same purpose.

## How This Helps Build the Website

- **ui-designer + ux-designer agents** can review and suggest layout, styling, and user flow improvements for the Astro site.
- **frontend-developer agent** helps with component architecture, Astro-specific patterns, and responsive design.
- **typescript-pro agent** ensures clean, type-safe code across the project.
- **context7 MCP** means agents can reference the latest Astro and Tailwind docs instead of relying on potentially outdated training data.
- **playwright MCP** enables testing the site in a real browser to catch visual bugs and verify functionality.
