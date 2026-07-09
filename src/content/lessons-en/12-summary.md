---
title: "Summary and best practices"
description: "A recap, a checklist, common mistakes, and where to go next."
order: 12
duration: "5 min"
icon: "🎓"
quiz:
  - question: "What’s the correct order of work in SDD?"
    options:
      - "Code → Tests → Documentation"
      - "Describe (propose) → Agree (review) → Implement (apply) → Archive"
      - "Write code right away, figure it out later"
      - "Archive → Describe → Implement"
    correctIndex: 1
    explanation: "SDD: first describe and agree on WHAT (propose + review), then implement (apply), then close and update the source of truth (archive). Most decisions are made at the cheap planning stage."
  - question: "Which of these is a correct OpenSpec requirement?"
    options:
      - "Use the LoginService class with JWT"
      - "The system SHALL let the user in with the correct password"
      - "Make it fast and pretty"
      - "state.isValid must be true"
    correctIndex: 1
    explanation: "A correct requirement describes observable behavior without code. 'Let the user in with the correct password' — about behavior. Classes, internal variables, vague words — out of place."
  - question: "What’s the best way to start adopting OpenSpec in an existing project?"
    options:
      - "Rewrite all the docs under OpenSpec at once"
      - "Start with one new change, without touching old docs"
      - "Delete the old wiki and start from scratch"
      - "Make the whole team study theory for a week"
    correctIndex: 1
    explanation: "OpenSpec is brownfield-friendly: start with ONE new change. Don’t try to document the whole system at once. Specs will grow organically as you work."
---

# Summary and best practices

You’ve gone the whole way. Let’s put it all together and reinforce the essentials.

## What we studied — the map

```mermaid
mindmap
  root((OpenSpec & SDD))
    Philosophy
      agree first
      fluid / iterative
      brownfield-friendly
    Specs specs/
      source of truth
      Purpose
      Requirement (###)
      Scenario (####)
      RFC 2119
    Changes changes/
      proposal.md
      design.md
      tasks.md
      delta specs
    Delta operations
      ADDED
      MODIFIED
      REMOVED
    Workflow OPSX
      explore
      propose
      review
      apply
      archive
```

## Ten commandments of good SDD

1. **🥇 WHAT before HOW.** First describe the behavior, then dive into code.
2. **👁️ Observability.** A requirement must be checkable without knowing the code.
3. **✍️ One SHALL.** One requirement — one statement.
4. **🎭 Scenarios.** Every requirement has GIVEN/WHEN/THEN, and more than one.
5. **🚫 No code in specs.** Classes and libraries belong in `design.md`.
6. **⚖️ Right strength.** `SHALL` for mandatory, `SHOULD` for desirable, `MAY` for optional.
7. **📦 One change = one goal.** If it doesn’t fit in a sentence — it’s several changes.
8. **🔄 Deltas, not rewrites.** Change via ADDED/MODIFIED/REMOVED.
9. **🔍 Review — mandatory.** Between propose and apply, always read the artifacts.
10. **♻️ Archive.** Don’t leave changes hanging — close the cycle.

## Common beginner mistakes

| Mistake | Why it’s bad | How to do it |
|--------|--------------|----------|
| Straight to code, no proposal | The AI will invent for you — and get it wrong | First `/opsx:propose` and review |
| Classes and functions in the spec | The spec is tied to the implementation | Only behavior |
| `SHALL` on everything | Blurs priorities | Honestly grade by strictness |
| One scenario (only success) | You miss edge cases | Success + error + boundaries |
| Forgot to archive | The source of truth goes stale | Close changes with archiving |
| Rewrite the whole spec | Duplication, hard to review | Use deltas |
| Skip `validate --strict` | Catch structural bugs late | Always before archiving |

## A quick checklist for every change

```
□  propose created all artifacts?
□  proposal answers “why” and “what”?
□  delta specs are correct (ADDED/MODIFIED/REMOVED)?
□  every requirement has scenarios?
□  validate --strict passed with no errors?
□  code written, tasks checked [x]?
□  archive done, specs updated?
```

## Where to go next

### Useful links

- 🌐 **Site:** https://openspec.dev
- 💻 **Repository:** https://github.com/Fission-AI/OpenSpec
- 📦 **Package:** `npm install -g @fission-ai/openspec@latest`
- 💬 **Discord:** https://discord.gg/YctCnvvshC

### What to try on your project

1. **Install OpenSpec** in an existing project: `openspec init`
2. **Describe one feature** via `/opsx:propose` — something small
3. **Go through the whole cycle**: propose → review → apply → archive
4. **See** how `openspec/specs/` updates after archiving
5. **Gradually** describe the rest of the system

### Deeper into OpenSpec

- **Profiles:** `openspec config profile` — switch between `core` and `expanded` (more commands)
- **Custom schemas:** `openspec schema` — your own sets of artifacts
- **Stores (beta):** for teams where specs live in a separate repo
- **Stores:** `openspec store setup` — sync specs across repositories

### If something doesn’t work

```bash
openspec doctor       # installation diagnostics
openspec context      # show the context the AI sees
openspec config list  # all settings
openspec feedback "message"  # report a problem
```

---

## 🎉 Congratulations!

You’ve completed **all 12 lessons** on OpenSpec and Spec-Driven Development. Now you:

- ✅ Understand the “agree first” philosophy
- ✅ Know the structure of `openspec/` and the artifacts
- ✅ Can write specs and scenarios
- ✅ Master delta operations for brownfield
- ✅ Have gone through the whole OPSX cycle
- ✅ Are ready to adopt SDD in your projects

The main rule you take with you:

> **Describe WHAT, agree, and only then build HOW.**

Good luck with Spec-Driven Development! 🚀
