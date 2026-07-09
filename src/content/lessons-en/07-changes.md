---
title: "A Change — the unit of work"
description: "Change artifacts: proposal, design, tasks."
order: 7
duration: "5 min"
icon: "📦"
quiz:
  - question: "What is a change in OpenSpec?"
    options:
      - "One git commit"
      - "A folder with artifacts under one name: proposal, design, tasks, delta specs"
      - "A command to delete a file"
      - "A change to server config"
    correctIndex: 1
    explanation: "A change is a folder in openspec/changes/<name>/ containing all artifacts: proposal.md (why and what), design.md (how), tasks.md (checklist), and specs/ (delta specs)."
  - question: "Why four artifacts (proposal, specs, design, tasks)?"
    options:
      - "To have more files"
      - "Each answers its own question: why/what changes, how to build, what to do"
      - "They are mandatory phases you can’t move between"
      - "They must be filled in strictly this order, once and for all"
    correctIndex: 1
    explanation: "Artifacts split the questions. Proposal — why and what. Specs — what changes in behavior. Design — how technically. Tasks — a work checklist. By OpenSpec’s philosophy these are 'enablers, not gates' — you can move between them freely."
  - question: "Which statement about OpenSpec artifacts is true?"
    options:
      - "They are rigid phases, you can’t go back"
      - "They are 'gates': you can’t proceed without finishing one"
      - "They are enablers, you can revisit them at any time"
      - "They must be filled only at the end of the work"
    correctIndex: 2
    explanation: "OpenSpec explicitly says: artifacts are 'enablers, not gates.' You can go back to the proposal while writing tasks — that’s normal. SDD is iterative, not waterfall."
---

# A Change — the unit of work

The `openspec/specs/` folder is the **current state** of the system. And **every new change** lives separately, in the `openspec/changes/` folder.

## A change = one unit of work

Every change (feature, fix, improvement) is a **separate folder** with its own name:

```
openspec/changes/
└── add-password-reset/
    ├── proposal.md     ← why and what (intent)
    ├── design.md       ← how (technical approach)
    ├── tasks.md        ← a work checklist
    ├── .openspec.yaml  ← metadata (optional)
    └── specs/          ← delta specs (what changes in requirements)
        └── auth/spec.md
```

The main principle: **one change = one clear goal** that you can state in one sentence. If the goal doesn’t fit in a sentence, it’s probably several changes.

## The four artifacts

### 1. `proposal.md` — why and what

The most important file. Answers **“why we’re doing this”** and **“what exactly.”** Structure:

```markdown
# Proposal: Password reset

## Intent
Users often forget their password. Today they write to
support and wait. We want to give them self-service reset.

## Scope
Included:
- “Forgot password?” form
- Email with a reset link
- A page to set a new password

Not included:
- Reset via SMS (a separate task)
- Two-factor authentication
```

Three sections: `## Intent` (why), `## Scope` (what’s in / out), `## Approach` (the general approach).

### 2. `specs/` — delta specs

A folder with **specs of changes** — which requirements will be added, changed, or removed. The next lesson is entirely about them.

### 3. `design.md` — how technically

Here lives the **implementation**: which classes, libraries, architectural decisions. This is the place for “how,” which **must not** go into specs.

```markdown
## Technical Approach
Use the nodemailer library to send emails.
The reset token is a JWT with a 15-minute TTL, stored in Redis.

## Architecture Decisions

### Decision: JWT instead of a random token in the DB
Reason: no new table needed, TTL is built in.
Trade-off: can’t revoke the token before expiry.
```

### 4. `tasks.md` — a work checklist

A concrete list of tasks with checkboxes. The AI will tick them off as it works:

```markdown
## 1. Backend
- [ ] 1.1 Create the POST /forgot-password endpoint
- [ ] 1.2 Generate the reset token
- [ ] 1.3 Send the email

## 2. Frontend
- [ ] 2.1 “Forgot password?” form
- [ ] 2.2 New password page
```

## “Enablers, not gates” 🚪✨

An important OpenSpec idea: artifacts are **“enablers, not gates.”**

What that means in practice:

- ❌ **Not**: “first perfectly fill the proposal, then you may proceed to specs, then to design”
- ✅ **But**: you can jump between them, go back, refine

While writing `tasks.md` you realize `proposal.md` needs an edit? Edit it. That’s normal. SDD is **iterative**, not waterfall.

## Change names

Folder names are short, meaningful, with hyphens:

- ✅ `add-password-reset` — clear
- ✅ `fix-cart-double-total` — clear
- ❌ `change1` — meaningless
- ❌ `My change` — non-ASCII and spaces are bad for git/CLI

---

**In short:** a change is a folder with four artifacts, each answering its own question. Now — the most interesting part: **delta specs**.
