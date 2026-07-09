---
title: "Delta specs: ADDED, MODIFIED, REMOVED"
description: "OpenSpec’s secret weapon for brownfield projects."
order: 8
duration: "6 min"
icon: "🔄"
sandbox:
  mode: delta
  starter: "## ADDED Requirements\n\n### Requirement: Two-factor authentication\nThe user MUST be able to enable 2FA.\n\n#### Scenario: Enabling 2FA\n- GIVEN the user in settings\n- WHEN they enable 2FA\n- THEN a code is requested on the next login\n"
quiz:
  - question: "What is a delta spec?"
    options:
      - "A full new version of the entire spec"
      - "A description of only the CHANGES (added/modified/removed), not the whole spec"
      - "A change-log file"
      - "A copy of design.md"
    correctIndex: 1
    explanation: "A delta spec describes only the diff against the current spec. It’s like a git diff, but for requirements. You don’t rewrite the whole documentation."
  - question: "What are the three main delta operations?"
    options:
      - "START / STOP / RESTART"
      - "ADDED / MODIFIED / REMOVED"
      - "BEGIN / CHANGE / END"
      - "NEW / OLD / BOTH"
    correctIndex: 1
    explanation: "Three operations: ADDED (add a requirement), MODIFIED (change an existing one), REMOVED (remove an obsolete one). On archiving they’re applied to the source of truth."
  - question: "Why the delta approach (instead of rewriting the whole spec)?"
    options:
      - "To make the spec longer"
      - "To avoid rewriting all the docs on every change — ideal for existing projects"
      - "It takes less disk space"
      - "Because it compiles faster"
    correctIndex: 1
    explanation: "The delta approach is OpenSpec’s killer feature for brownfield. You write only the edits, leaving the rest alone. Easy to review (you see exactly what changes), no duplicated text, safe for large existing specs."
---

# Delta specs: ADDED, MODIFIED, REMOVED

This is the **crowning concept** of OpenSpec and its main advantage over other tools. This lesson alone is worth going through the whole tutorial for.

## The problem: rewriting everything is painful

Say you have a big project with a detailed 200-line login spec. You want to add a small new scenario “login via Google.”

If you rewrite **the whole** spec, that means:
- 📝 lots of duplicated text
- 👀 on review it’s unclear **what exactly** changed
- ⚠️ easy to accidentally delete something important
- 😩 tedious every time

OpenSpec’s solution: **delta specs** — you write only the **diff**.

## The three operations

A delta spec lives in `changes/<name>/specs/<domain>/spec.md` and uses three headings:

### `## ADDED Requirements` — add

New behavior that didn’t exist before:

```markdown
## ADDED Requirements

### Requirement: Login via Google
The user MUST be able to log in with a Google account.

#### Scenario: Successful Google login
- GIVEN the user clicked “Log in with Google”
- WHEN they confirm access in the Google window
- THEN they reach their dashboard
```

On archiving this is **added** to the main spec.

### `## MODIFIED Requirements` — change

Existing behavior changes. You write the **full new version** of the requirement:

```markdown
## MODIFIED Requirements

### Requirement: Password length
The password MUST be at least 12 characters
and include at least one digit.
```

The old version (where it was “8 characters”) is **replaced** with this one.

### `## REMOVED Requirements` — remove

Obsolete behavior is deleted. Always with a reason:

```markdown
## REMOVED Requirements

### Requirement: Login by username
Reason: we no longer use usernames, only email.
Migration: old usernames were auto-converted to email.
```

A good practice — always state the **reason** and **how to migrate**.

## What it looks like as a whole

One delta file can contain all three operations:

```markdown
## ADDED Requirements
### Requirement: Login via Google
...

## MODIFIED Requirements
### Requirement: Password length
...

## REMOVED Requirements
### Requirement: Login by username
...
```

## The metaphor: git for requirements

If you use git, you know `git diff` — it shows **only the changes**, not the whole file. Delta specs are the same, but for **requirements**:

| Git | OpenSpec |
|-----|----------|
| `+` added line | `## ADDED Requirements` |
| changed line | `## MODIFIED Requirements` |
| `-` removed line | `## REMOVED Requirements` |
| a commit | archiving a change |

## Why it’s great for existing projects 🏚️→🏡

“Brownfield” is a project that **already has code and docs**. OpenSpec is built exactly for that:

- no need to rewrite all the docs under a new tool
- every change is **small and focused**
- a reviewer sees **only the edit** — faster to check
- you can adopt OpenSpec **gradually**, not as a “big bang”

## What happens on archiving

When a change is ready and archived:

1. `ADDED` → appended to the main spec
2. `MODIFIED` → replace the old requirements
3. `REMOVED` → deleted from the main spec

After that the main spec (`openspec/specs/`) is **fully current** again. We’ll cover that in detail in the archiving lesson.

---

## 🧪 Sandbox: write a delta spec

Try writing a delta spec with an `ADDED` operation. The sandbox will hint if the structure is wrong.

