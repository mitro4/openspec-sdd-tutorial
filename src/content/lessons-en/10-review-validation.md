---
title: "Review and validation"
description: "The list, show, validate commands. Spec quality criteria."
order: 10
duration: "5 min"
icon: "🔍"
quiz:
  - question: "Which command checks a change or spec for structural errors?"
    options:
      - "openspec list"
      - "openspec show"
      - "openspec validate"
      - "openspec init"
    correctIndex: 2
    explanation: "`openspec validate <name>` checks structural correctness: do requirements have scenarios, are the hashes correct, is there a delta in the change. The --strict flag enables deeper checks."
  - question: "What does `openspec list --specs` show?"
    options:
      - "Only changes"
      - "A list of all specs (the source of truth)"
      - "Project settings"
      - "AI logs"
    correctIndex: 1
    explanation: "`openspec list --specs` shows specs in openspec/specs/. `--changes` shows changes. Without a flag — both. Handy for an overview."
  - question: "Which statement about requirement quality is true?"
    options:
      - "The longer a requirement, the better"
      - "One requirement = one SHALL statement; it must be observable"
      - "A requirement should mention classes and libraries"
      - "The more requirements in one, the better"
    correctIndex: 1
    explanation: "Each requirement = one behavior, one keyword (SHALL/MUST etc.). And it must be observable — a tester without the code can check it. It must not mention the implementation."
---

# Review and validation

Creating a change is half the job. You have to **check** it. In this lesson — the tools and quality criteria.

## Three terminal commands for an overview

### `openspec list` — what we have

Shows all specs and changes:

```bash
openspec list
openspec list --specs      # only specs (source of truth)
openspec list --changes    # only changes
openspec list --sort recent  # sort by recency
```

### `openspec show <name>` — details

Shows the contents of a specific spec or change:

```bash
openspec show auth-login
openspec show add-password-reset --type change
openspec show add-password-reset --deltas-only  # only deltas
```

### `openspec view` — dashboard

Opens an interactive panel with the whole project — handy for an overview.

## Validation: a formal check 🔧

`openspec validate` checks **structure** — what’s easy to check automatically:

```bash
openspec validate add-password-reset          # one change
openspec validate --changes                    # all changes
openspec validate --specs                      # all specs
openspec validate --all                        # everything
openspec validate add-password-reset --strict  # deep check
openspec validate add-password-reset --json    # for CI/scripts
```

### What the validator catches

- ❌ A requirement has no scenarios
- ❌ Mixed up `###` and `####`
- ❌ A change has no delta operation
- ❌ A delta uses `## ADDED Requirements` incorrectly
- ⚠️ `design.md` has no `Technical Approach` section

### Example output

```
✓ proposal.md — OK
✓ specs/auth/spec.md — OK
⚠ design.md: missing 'Technical Approach' section
✓ tasks.md — OK
```

Validation is about **structure**. About **meaning** — that’s what review is for.

## A review checklist 👁️

When reviewing a change (yours or someone else’s), check:

### About the proposal

- [ ] Is it clear **why** we’re doing this (Intent)?
- [ ] Is it clear what’s **in** and **out** (Scope)?
- [ ] Can you state the goal in one sentence?

### About the requirements (delta specs)

- [ ] Do they describe **behavior**, not code?
- [ ] One requirement = one statement (one `SHALL`)?
- [ ] Does every requirement have **scenarios**?
- [ ] Are scenarios **observable** (THEN — not about internals)?
- [ ] Are **errors and edge cases** covered, not only success?
- [ ] Is the **keyword** (`SHALL`/`SHOULD`/`MAY`) chosen correctly?

### About the delta

- [ ] `ADDED` — is it really new (didn’t exist before)?
- [ ] `MODIFIED` — is it the full new version of the requirement?
- [ ] `REMOVED` — with a reason and migration?

### About the design

- [ ] Is there a `Technical Approach`?
- [ ] Are **architectural decisions** recorded with rationale?
- [ ] Any contradictions with the spec?

## Signs of a good spec ✨

| Sign | Example |
|---------|--------|
| **Observability** | “sees an error message”, not “`state.error = true`” |
| **One SHALL** | one requirement — one statement |
| **Concrete** | “at least 8 characters”, not “long enough” |
| **Case coverage** | success + error + edge case |
| **No code** | no classes, no libraries |

## Signs of a bad spec ⚠️

- 🚫 “The system should be fast” — **not measurable**
- 🚫 “Uses Redis for cache” — **that’s code, not behavior**
- 🚫 “Should work reliably and conveniently” — **too vague**
- 🚫 A scenario without WHEN — **unclear what we’re checking**

## Tip: run `--strict` before archiving

Before archiving a change, always:

```bash
openspec validate <name> --strict
```

Strict mode catches more problems. Better to spend a minute here than redo later.

---

Quality is checked. Next — the final chord: **archiving** and how specs stay alive.
