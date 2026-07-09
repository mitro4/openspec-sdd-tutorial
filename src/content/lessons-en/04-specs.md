---
title: "Specs — the source of truth"
description: "The spec.md format: Purpose, Requirements, Scenarios."
order: 4
duration: "5 min"
icon: "📜"
sandbox:
  mode: spec
  starter: "# Login Specification\n\n## Purpose\nDescribes how a user logs into the app.\n\n## Requirements\n\n### Requirement: Login by email\nThe user MUST be able to log in with email and password.\n\n## Scenario: Successful login\n- GIVEN the user on the login page\n- WHEN they enter a valid email and password\n- THEN they reach their dashboard\n"
quiz:
  - question: "Which heading is CORRECT for a requirement in OpenSpec?"
    options:
      - "## Requirement: Login"
      - "### Requirement: Login"
      - "**Requirement:** Login"
      - "- Requirement: Login"
    correctIndex: 1
    explanation: "Requirements start with exactly three hashes: `### Requirement: Name`. Scenarios use exactly four: `#### Scenario: Name`. The number of hashes matters to the validator."
  - question: "Does a spec describe HOW it’s built or WHAT should happen?"
    options:
      - "HOW: which classes and functions to use"
      - "WHAT: which behavior is expected from the system"
      - "Both mixed together"
      - "Only the history of changes"
    correctIndex: 1
    explanation: "A spec describes WHAT — observable behavior. The implementation (classes, libraries) belongs in design.md, not the spec. A spec must be understandable to someone who has never seen the code."
---

# Specs — the source of truth

The `openspec/specs/` folder is the **most important** place in the project. It answers the question: **“What does our system do right now?”**

## Why the specs/ folder exists

If a year later someone asks “how does our login work?”, the answer lives in `openspec/specs/` — that’s the **source of truth**. Not the code (it’s hard to read), not a stale wiki, but living specs.

Specs are split by **domains** (areas of responsibility):

```
openspec/specs/
├── auth-login/spec.md        ← about login
├── auth-session/spec.md      ← about sessions
├── checkout-cart/spec.md     ← about the cart
└── checkout-payment/spec.md  ← about payment
```

## Anatomy of spec.md

Every `spec.md` file is structured the same way. Three levels:

```markdown
# Login Specification

## Purpose
In short: what this file is about.

## Requirements

### Requirement: Login by email
The user MUST be able to log in with email and password.

#### Scenario: Successful login
- GIVEN the user on the login page
- WHEN they enter a valid email and password
- THEN they reach their dashboard

#### Scenario: Wrong password
- GIVEN the user on the login page
- WHEN they enter the wrong password
- THEN they see an error message
```

## Four structure rules

1. **`## Purpose`** — a short description of what the spec is about (1–3 sentences)
2. **`### Requirement: Name`** — each requirement with **exactly 3 hashes**
3. Under the requirement — its description: `The system SHALL...`
4. **`#### Scenario: Name`** — scenarios with **exactly 4 hashes**, nested under the requirement

> 💡 **The number of hashes is critical.** The OpenSpec validator complains if you mix up `###` and `####`. Remember: requirement = 3, scenario = 4.

## WHAT, not HOW

The most common beginner mistake is writing about the implementation in the spec. **That’s not allowed.**

| ❌ Bad (about code) | ✅ Good (about behavior) |
|---|---|
| “Use the `Authenticator` class” | “The system validates the password” |
| “Password is hashed with bcrypt” | “The password is stored in a protected form” |
| “Redirect via `window.location`” | “The user reaches their dashboard” |

Rule: **a tester who never saw the code must be able to understand and check the spec.** If a spec mentions classes/libraries, it’s no longer a spec — it’s a design doc.

## How many scenarios to write?

Under every requirement — **at least one** scenario. Better — several: success, error, edge case.

```markdown
### Requirement: Password reset
The user MUST be able to reset their password via an email link.

#### Scenario: Successful reset
- GIVEN the user clicked “Forgot password?”
- WHEN they enter their email
- THEN they receive an email with a link

#### Scenario: Email doesn’t exist
- GIVEN the user clicked “Forgot password?”
- WHEN they enter an unregistered email
- THEN they see “if the email exists, a message was sent”
```

The second scenario is important: it describes **safe** behavior (we don’t reveal that the email wasn’t found). Such nuances are easy to miss without a spec.

---

## 🧪 Sandbox: try it yourself

Below is a spec editor. Try to make the check pass green. Hints appear after clicking “Check.”

