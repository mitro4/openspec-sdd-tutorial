---
title: "Why Spec-Driven Development"
description: "Where it all begins: why it pays to agree on what to build first."
order: 1
duration: "3 min"
icon: "🎯"
quiz:
  - question: "What is the core idea of Spec-Driven Development?"
    options:
      - "Write code first, document later"
      - "Agree on WHAT to build first, then build it"
      - "Replace developers with AI entirely"
      - "Write as many tests as possible"
    correctIndex: 1
    explanation: "SDD is “agree first, then build with confidence.” A spec describes WHAT we do before any code is written."
  - question: "Which problem most often arises WITHOUT a spec when working with AI?"
    options:
      - "AI does everything perfectly, no problems"
      - "AI writes code that is too fast"
      - "AI fills in the details for you and builds the wrong thing"
      - "The code cannot be run"
    correctIndex: 2
    explanation: "Without an explicit spec, AI guesses the requirements on its own — and often gets them wrong, inventing behavior you meant but never said."
---

# Why Spec-Driven Development

Imagine you ask an AI assistant to “add user registration.” A minute later, the code is ready. But then it turns out:

- The AI made registration **by email**, but you wanted **by phone number** 📱
- The AI **didn’t add** password validation, though you considered it obvious 🔒
- The AI invented **extra fields** that shouldn’t exist ❓

Result: you redo the work several times, get frustrated, waste time.

## A spec is a contract

A **spec** is a short description of **what** the software should do, written **before** the code. Not “how” (that’s for developers), but exactly “what.”

> **A spec answers “WHAT?”, not “HOW?.”**

When a spec exists:
- ✅ You and the AI understand the task the same way
- ✅ It’s easy to check whether it was done right
- ✅ If you come back to the project in six months, you immediately see what should work

## Spec-Driven Development in plain words

**Spec-Driven Development (SDD)** is an approach where:

1. First you **describe** the desired behavior
2. Then you **agree** on the plan with the team (or with AI)
3. Only then do you **write code**
4. At the end you **update** the description — it stays current

Sounds “obvious,” but in practice most people skip the first two steps and dive straight into code. SDD puts them back where they belong.

### Not a waterfall, but a flow 🌊

SDD does **not** mean “first we write a hundred pages of docs, then code for a year.” Modern SDD is light and alive:

- → **fluid**, not rigid
- → **iterative**, not waterfall
- → **easy**, not complex
- → rules can be revisited at any time

The motto: **agree first, then build with confidence.**

---

In the next lesson we’ll meet **OpenSpec** — the tool that makes SDD convenient specifically for working with AI assistants.
