---
title: "Archiving and the 'eternal cycle'"
description: "How deltas merge into the source of truth."
order: 11
duration: "5 min"
icon: "♻️"
quiz:
  - question: "What does /opsx:archive do?"
    options:
      - "Deletes the change forever"
      - "Merges delta specs into the main spec and moves the change to changes/archive/"
      - "Deploys the code to production"
      - "Clears the git history"
    correctIndex: 1
    explanation: "Archiving: 1) ADDED requirements are appended to the main spec, MODIFIED replace the old ones, REMOVED are deleted; 2) the change folder moves to changes/archive/YYYY-MM-DD-name/. The source of truth is current again."
  - question: "What’s the difference between /opsx:sync and /opsx:archive?"
    options:
      - "No difference"
      - "sync merges deltas into specs but does NOT archive the change; archive does both"
      - "sync deletes files, archive doesn’t"
      - "archive only works with old versions"
    correctIndex: 1
    explanation: "sync = only merge deltas into the main spec (the change stays active). archive = merge + move to archive. sync is handy when the change isn’t closed yet but you want to already see the edits in the source of truth."
  - question: "What’s the naming format for an archived change folder?"
    options:
      - "archive_<name>.txt"
      - "YYYY-MM-DD-<name>/ (date + name)"
      - "<name>_old/"
      - "backup_<random number>/"
    correctIndex: 1
    explanation: "Archived folder: changes/archive/YYYY-MM-DD-<name>/. The date helps see when a change was closed and avoids name collisions."
---

# Archiving and the “eternal cycle”

We’ve gone the whole way: from idea to finished code. One last step remains — **archiving**. It’s what closes the loop and makes specs a **living** document.

## What archiving is

`/opsx:archive <name>` (or `openspec archive <name>` in the terminal) is the finale of a change. It does two things:

### 1. Merges delta specs into the source of truth

Let’s recall the three delta operations and how they’re applied:

```mermaid
flowchart TD
    A[Change delta spec] --> B{Operation}
    B -- ADDED --> C[Append to the main spec]
    B -- MODIFIED --> D[Replace the old requirement]
    B -- REMOVED --> E[Delete from the main spec]
    C --> F[openspec/specs/ updated]
    D --> F
    E --> F
```

After the merge, the `openspec/specs/` folder is **fully current** again — describing the new behavior of the system.

### 2. Moves the change to the archive

The folder moves:

```
WAS:  openspec/changes/add-password-reset/
NOW:  openspec/changes/archive/2026-07-10-add-password-reset/
```

Format: **`YYYY-MM-DD-<name>/`**. The date — when it was closed, the name — as it was.

## Archive commands

In the terminal:

```bash
openspec archive add-password-reset            # with confirmation
openspec archive add-password-reset --yes      # without prompts
openspec archive add-password-reset --skip-specs  # don't merge specs
openspec archive add-password-reset --no-validate  # skip validation
```

In the AI chat:

```
/opsx:archive add-password-reset
```

## sync vs archive — the difference

Two similar commands, but they behave differently:

| | `/opsx:sync` | `/opsx:archive` |
|---|---|---|
| Merges deltas into specs | ✅ Yes | ✅ Yes |
| Moves the change to archive | ❌ No | ✅ Yes |
| The change stays active | ✅ Yes | ❌ No (closed) |

**When to use which:**
- `sync` — the change is **not closed** yet, but you want to already see the edits in the source of truth (e.g., part was already accepted)
- `archive` — the change is **fully done**, the work is shipped

## The “eternal cycle” of specs 🔄

This is the **most important idea** in all of OpenSpec. Specs aren’t static — they **evolve** with the project:

```mermaid
flowchart LR
    S1["📋 specs/<br/>describes current behavior"] --> C["📦 change<br/>proposes a delta"]
    C --> I["💻 implement<br/>code is written"]
    I --> A["🗄️ archive<br/>delta merges"]
    A --> S2["📋 specs/<br/>describes NEW behavior"]
    S2 -.->|next change| C
```

This cycle repeats for every change:

1. **Specs** describe current behavior
2. A **change** proposes a delta (what changes)
3. **Implementation** makes the delta real in code
4. **Archiving** folds the delta back into the specs
5. **Specs** now describe the new behavior
6. → The next change builds on the updated base

Every turn of the cycle **enriches** the source of truth. After a year of work you’ll have:
- current, detailed documentation
- a history of changes in `changes/archive/`
- context for new team members

## What the archive stores

In `changes/archive/` live **all closed** changes, in full:

```
openspec/changes/archive/
├── 2026-06-01-add-auth-login/
│   ├── proposal.md
│   ├── design.md
│   ├── tasks.md
│   └── specs/
├── 2026-06-15-add-password-reset/
└── 2026-07-01-fix-cart-total/
```

It’s a **history of decisions**: why something was done this way and not another. More valuable than commit messages — here you see both “why” and the alternatives.

## Checklist before archiving

- [ ] `openspec validate <name> --strict` — no errors
- [ ] All tasks in `tasks.md` are checked `[x]`
- [ ] The code is implemented and tested
- [ ] Delta specs reflect the **real** behavior (not the desired)
- [ ] Reviewers agreed

---

**Lesson takeaway:** archiving isn’t “cleanup,” it’s **stitching** changes into the source of truth. It keeps specs alive. In the final lesson — a summary of everything and best practices.
