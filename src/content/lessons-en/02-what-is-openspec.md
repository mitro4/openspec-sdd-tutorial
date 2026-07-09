---
title: "What is OpenSpec"
description: "Meet OpenSpec and its philosophy."
order: 2
duration: "4 min"
icon: "🧩"
quiz:
  - question: "What is OpenSpec?"
    options:
      - "An AI coding assistant, like Copilot"
      - "A lightweight layer between you and AI that helps agree on WHAT to build"
      - "A programming language"
      - "A database for storing specs"
    correctIndex: 1
    explanation: "OpenSpec is a spec layer between you and your AI assistant. It is NOT an AI agent; it works WITH any AI agent."
  - question: "Are OpenSpec and OpenCode the same thing?"
    options:
      - "Yes, two names for one tool"
      - "No: OpenCode is an AI agent, OpenSpec is a spec framework that works with it"
      - "OpenSpec is a newer version of OpenCode"
      - "OpenCode is the part of OpenSpec that writes code"
    correctIndex: 1
    explanation: "They are different. OpenCode is an AI agent (writes code in the terminal), OpenSpec is a spec framework. OpenSpec officially supports OpenCode as one of 30+ tools."
  - question: "What does 'brownfield' mean in OpenSpec's philosophy?"
    options:
      - "Projects only in Java"
      - "Only brand-new projects from scratch"
      - "Working with ALREADY existing projects, not only greenfield"
      - "Enterprise projects"
    correctIndex: 2
    explanation: "Brownfield means projects that already have code. OpenSpec deliberately describes changes as small 'deltas' instead of rewriting all the docs."
---

# What is OpenSpec

## Definition

**OpenSpec** is a lightweight open-source framework for Spec-Driven Development. It sits **between you and your AI assistant** so you first **agree on what** to build, and only then build it.

Important: OpenSpec **is not an AI agent**. It works **with any** AI assistant — Claude, Cursor, GitHub Copilot, and even OpenCode.

## Site and repository

- 🌐 Site: **https://openspec.dev**
- 💻 Repository: **github.com/Fission-AI/OpenSpec**
- 📦 Package: `@fission-ai/openspec`
- Creator: the company **Fission**

## Five philosophy principles

OpenSpec is built on simple principles:

| Principle | Meaning |
|---------|-----------|
| **fluid** | Not rigid, rules can change |
| **iterative** | Not a “waterfall” — small steps |
| **easy** | Minimal complexity, markdown files |
| **brownfield** | Works with existing projects, not only “from scratch” |
| **scalable** | From personal projects to big teams |

## What OpenSpec is NOT ⚠️

It’s easy to confuse with other tools. Remember the distinctions:

- **OpenCode** — a separate AI agent (writes code in the terminal). OpenSpec is friends with it, but they are different things.
- **GitHub Spec Kit** — another, heavier tool from GitHub. It has its own headers (`## Rationale`, `## Scenarios`). OpenSpec is simpler.
- **OpenAPI Spec** — a spec for REST APIs (swaggers). That’s a different world.

## The big idea: delta specs

OpenSpec’s secret weapon is **delta specs** (specs of changes). Instead of rewriting all the docs on every change, you write a **small edit**:

- `ADDED` — add new behavior
- `MODIFIED` — change existing behavior
- `REMOVED` — remove old behavior

It’s like a **git diff, but for requirements**. Perfect for brownfield projects. A whole lesson is devoted to it.

## How it looks in practice

When you start working with OpenSpec, a folder appears in your project:

```
your-project/
└── openspec/
    ├── specs/        ← source of truth: how everything works NOW
    ├── changes/      ← changes you are working on
    └── config.yaml   ← project settings
```

Everything is stored as **plain markdown files** — you can commit them to git, read them, edit them. No magic, no databases.

---

Next, we’ll see how to install OpenSpec and create this structure in your project.
