---
title: "Installation and openspec init"
description: "How to install OpenSpec and initialize a project."
order: 3
duration: "4 min"
icon: "⚙️"
quiz:
  - question: "Which command installs OpenSpec?"
    options:
      - "pip install openspec"
      - "npm install -g @fission-ai/openspec@latest"
      - "brew install openspec"
      - "git clone openspec"
    correctIndex: 1
    explanation: "OpenSpec is the npm package @fission-ai/openspec. Install it globally: `npm install -g @fission-ai/openspec@latest`. You need Node.js 20.19.0 or newer."
  - question: "What does `openspec init` do?"
    options:
      - "Deletes old specs"
      - "Creates the openspec/ folder with specs/ and changes/ and sets up your AI tools"
      - "Launches an AI assistant"
      - "Compiles the project"
    correctIndex: 1
    explanation: "`openspec init` creates the openspec/ structure (with specs/ and changes/), the config.yaml file, and installs skill files for your AI tools (e.g. Claude or Cursor)."
  - question: "Do you need API keys or an MCP server for OpenSpec to work?"
    options:
      - "Yes, an OpenAI key is mandatory"
      - "Yes, an MCP server is required"
      - "No, no keys or servers are needed"
      - "Only for the paid version"
    correctIndex: 2
    explanation: "OpenSpec requires neither API keys nor MCP servers. It’s just markdown files plus a CLI. You already have your AI agent — OpenSpec only helps you 'speak the same language' with it."
---

# Installation and openspec init

## Step 1. Check Node.js

OpenSpec runs on Node.js. You need version **20.19.0 or newer**. Check yours:

```bash
node --version
```

If the version is lower — update Node.js from the official site nodejs.org.

## Step 2. Install OpenSpec

Open a terminal and run:

```bash
npm install -g @fission-ai/openspec@latest
```

The `-g` (global) flag installs the tool globally so the `openspec` command is available everywhere.

Let’s check it works:

```bash
openspec --version
```

## Step 3. Initialize the project

Go to your project folder:

```bash
cd my-project
openspec init
```

The command will ask **which AI tools** you use (Claude, Cursor, Copilot, etc.) and create the right files.

You can also specify tools with a flag right away:

```bash
openspec init --tools claude,cursor
```

## What appears in the project

After `init`, an `openspec/` folder appears in the root:

```
my-project/
├── openspec/
│   ├── specs/              ← source of truth (how the system behaves now)
│   ├── changes/            ← current changes
│   └── config.yaml         ← project settings
└── ... the rest of the code ...
```

### What’s inside config.yaml

The settings file contains:

```yaml
schema: spec-driven        # default workflow schema
context: |                  # context the AI sees on every request
  Tech stack, conventions, project constraints...
rules:                      # rules for specific artifacts
  proposal: [...]
  specs: [...]              # e.g. "use Given/When/Then"
  design: [...]
  tasks: [...]
```

The `context` field is the most important. You write there everything the AI should know about the project: what it’s written in, your habits, what must never be done. This text is **injected into every** planning request.

## Useful init flags

| Flag | What it does |
|------|-----------|
| `--tools claude,cursor` | Set up for specific tools right away |
| `--force` | Recreate, even if openspec/ already exists |
| `--profile core` | Base command profile (default) |

## No keys or servers 🔑

The main convenience: OpenSpec requires **nothing** of the sort:

- ❌ API keys
- ❌ MCP servers
- ❌ Subscriptions and payments
- ❌ Internet connection to work

Everything is stored locally in markdown files. You already have the AI assistant — OpenSpec only helps you “speak the same language” with it.

---

The structure is ready. In the next lesson we’ll dig into the main thing: **specs** — what they are and how they’re structured inside.
