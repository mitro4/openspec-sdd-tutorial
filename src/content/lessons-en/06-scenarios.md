---
title: "GIVEN/WHEN/THEN scenarios"
description: "How to write testable, observable scenarios."
order: 6
duration: "5 min"
icon: "🎬"
sandbox:
  mode: spec
  starter: "# Shopping Cart Specification\n\n## Purpose\nDescribes the behavior of the shopping cart.\n\n## Requirements\n\n### Requirement: Add a product\nThe user MUST be able to add a product to the cart.\n\n#### Scenario: Adding one product\n- GIVEN the user on a product page\n- WHEN they click “Add to cart”\n- THEN the product appears in the cart\n"
quiz:
  - question: "What do the three words GIVEN/WHEN/THEN mean?"
    options:
      - "Given / When / Then — precondition, action, result"
      - "Verb / Tense / Place"
      - "Global / When / Test"
      - "Just three random words"
    correctIndex: 0
    explanation: "GIVEN — the initial state, precondition. WHEN — the action we’re checking. THEN — the expected, observable result. It’s the structure of a test case."
  - question: "What’s the difference between a good and a bad result in a scenario?"
    options:
      - "Good is long, bad is short"
      - "Good describes an observable result, bad describes the internal implementation"
      - "Good uses more technical terms"
      - "There’s no difference"
    correctIndex: 1
    explanation: "THEN must describe something you can SEE or MEASURE (a message, a navigation, a status) — not internal code state. “Account balance equals 100” — good. “The calculateTotal() function is called” — bad."
---

# GIVEN/WHEN/THEN scenarios

In the previous lesson we saw scenarios like `GIVEN ... WHEN ... THEN`. Let’s break them down — that’s the **heart** of every spec.

## Three words — three parts

Every scenario is a short story in three parts:

```
GIVEN  — the initial situation, the precondition
WHEN   — the action that happens
THEN   — what should result from it
```

Think of a scenario as a **test**: GIVEN — setup, WHEN — the test step, THEN — the assertion.

## A simple example

```markdown
#### Scenario: Successful login
- GIVEN the user on the login page
- WHEN they enter a valid email and password
- THEN they reach their dashboard
```

Part by part:

- **GIVEN** — where we start (user on the login page)
- **WHEN** — what we do (enters valid credentials)
- **THEN** — what should happen (reaches the dashboard)

## You can add AND

If there are several conditions, use `AND`:

```markdown
#### Scenario: Discount for a premium user
- GIVEN a user with premium status
- AND items in the cart worth $1000
- WHEN they place the order
- THEN a 10% discount is applied
- AND the total is $900
```

## The main rule: observability 👀

The most common mistake is writing in THEN **about the code**, not the result. A good THEN describes what you can **see or measure**.

| ❌ Bad (internals) | ✅ Good (visible result) |
|---|---|
| “THEN `login()` is called” | “THEN the user is in their dashboard” |
| “THEN `state.error = true`” | “THEN an error message is shown” |
| “THEN `token` saved in localStorage” | “THEN the user stays logged in after reload” |

Test: **if you handed the scenario to a tester who never saw the code, could they check it?** If not — the scenario is bad.

## Cover edge cases

One scenario = one situation. Don’t try to cram everything. Write several — especially for **errors and edge cases**:

```markdown
### Requirement: Age input

#### Scenario: Valid age
- GIVEN an age input field
- WHEN the user enters “25”
- THEN the value is accepted

#### Scenario: Negative age
- GIVEN an age input field
- WHEN the user enters “-5”
- THEN an error “age cannot be negative” is shown

#### Scenario: Non-numeric input
- GIVEN an age input field
- WHEN the user enters “twenty five”
- THEN an error “enter a number” is shown
```

The third scenario is golden: it’s the one usually forgotten, and then a bug ships to prod.

## One scenario = one check

Don’t write “when the user does A, then B, then C, and then...”. Those are three different scenarios that will confuse everyone. Split them.

## Cheat sheet

```
#### Scenario: <Short name>

- GIVEN <initial state>
  AND <additional conditions>
- WHEN <one action>
- THEN <observable result>
  AND <additional checks>
```

---

## 🧪 Sandbox: finish the scenarios

Try writing a scenario yourself. Hints will help if you get stuck.

