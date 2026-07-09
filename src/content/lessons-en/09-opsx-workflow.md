---
title: "The OPSX workflow"
description: "The full lifecycle: explore → propose → apply → archive."
order: 9
duration: "6 min"
icon: "🛤️"
quiz:
  - question: "Which command usually starts work on a change (to 'feel out' an idea)?"
    options:
      - "/opsx:apply"
      - "/opsx:archive"
      - "/opsx:explore"
      - "/opsx:propose"
    correctIndex: 2
    explanation: "explore is an optional first step to investigate an idea, without creating files. Good when it’s still unclear what you want. If the idea is clear — go straight to propose."
  - question: "What does /opsx:propose do?"
    options:
      - "Runs the code"
      - "Creates a change and drafts proposal + specs + design + tasks in one step"
      - "Deletes specs"
      - "Archives old changes"
    correctIndex: 1
    explanation: "propose is the main command. It creates the change folder and drafts all four artifacts (proposal, delta specs, design, tasks) in draft form. You then review and edit."
  - question: "When does the AI start writing CODE in the OPSX workflow?"
    options:
      - "Right after init"
      - "During explore"
      - "After propose and your review — when you run /opsx:apply"
      - "During archive"
    correctIndex: 2
    explanation: "The key SDD moment: code is written ONLY after the spec is agreed. apply launches the implementation of tasks from tasks.md and ticks them off as it goes."
---

# The OPSX workflow

Since version 1.0, OpenSpec uses a new workflow called **OPSX**. It’s a set of short commands you type into the chat with the AI.

## Two places for commands

Commands live in two places — don’t confuse them:

| Where | Example | When |
|-----|--------|-------|
| **Terminal** | `openspec init`, `openspec validate` | Setup, validation |
| **AI chat** | `/opsx:propose`, `/opsx:apply` | Working on a change |

The `/opsx:*` commands are **slash commands** you type into your AI assistant (Claude, Cursor, etc.).

## The full lifecycle

Below is the whole sequence from idea to archiving:

```mermaid
flowchart LR
    A[💡 Idea] --> B["/opsx:explore<br/>(optional)"]
    B --> C["/opsx:propose<br/>Creates change + artifacts"]
    C --> R[👁️ Your review<br/>and edits]
    R --> D["/opsx:apply<br/>AI writes code"]
    D --> V{Works?}
    V -- No --> R
    V -- Yes --> E["/opsx:archive<br/>Merge into specs"]
    E --> F[✅ Done]
```

## Let’s walk through each step

### Step 1: `/opsx:explore` (optional) 🔍

When the idea is still raw, you’re not sure of the best approach. Example:

```
/opsx:explore
I want to add two-factor authentication,
but I’m not sure whether via SMS or an app.
```

The AI will discuss options, weigh pros and cons. **No files are created** — it’s pure brainstorming.

You can skip it if you already know what you want.

### Step 2: `/opsx:propose` — the main command 📝

Creates a change and drafts **all artifacts** in one step:

```
/opsx:propose add-password-reset
Add self-service password reset via email.
```

The AI creates the `changes/add-password-reset/` folder and fills it:
- `proposal.md` — why and what
- `specs/` — delta specs (ADDED/MODIFIED/REMOVED)
- `design.md` — how technically
- `tasks.md` — a work checklist

Everything in **draft** form — then you edit.

### Step 3: Review and edits 👁️

**The most important step.** This is where SDD pays off:

1. Read `proposal.md` — did the AI understand the task correctly?
2. Look at the delta specs — are the requirements correct?
3. Edit what you don’t like
4. You can ask the AI: `fix the proposal, add a scenario for invalid email`

For a strict check in the terminal:

```bash
openspec validate add-password-reset --strict
```

**Only after review** — to the code. That’s “agree first.”

### Step 4: `/opsx:apply` — write code 💻

Launches the implementation:

```
/opsx:apply add-password-reset
```

The AI goes through `tasks.md`, executes tasks one by one and **ticks them off**:

```markdown
- [x] 1.1 Create the POST /forgot-password endpoint
- [x] 1.2 Generate the reset token
- [ ] 1.3 Send the email   ← next
```

### Step 5: `/opsx:archive` — the finale 🗄️

When everything is done and verified:

```
/opsx:archive add-password-reset
```

What happens:
1. Delta specs merge into the main spec (`openspec/specs/`)
2. The change folder moves to `changes/archive/YYYY-MM-DD-add-password-reset/`
3. The source of truth is current again

## The essence: two loops

Separate two processes in your head:

- 📋 **Planning** (propose + review): WHAT we do — on paper, cheap to fix
- 🔨 **Implementation** (apply): HOW we do it — in code, expensive to redo

SDD moves most decisions into the first loop, where mistakes are cheap to fix.

## A mini-dictionary of OPSX commands

| Command | What it does |
|---------|-----------|
| `/opsx:explore` | Brainstorm, no files |
| `/opsx:propose [name]` | Create a change with artifacts |
| `/opsx:update [name]` | Edit existing artifacts |
| `/opsx:apply [name]` | Implement the tasks (code) |
| `/opsx:sync [name]` | Merge deltas into specs (without archiving) |
| `/opsx:archive [name]` | Finale: merge + archive |

> 💡 **Deprecated commands.** In older tutorials you may see `/openspec:proposal`, `/openspec:apply`. They work, but are considered deprecated — use the new `/opsx:*` format.

---

Now you know the whole cycle. In the next lessons we’ll go deeper into **review and validation**, and then into the subtleties of archiving.
