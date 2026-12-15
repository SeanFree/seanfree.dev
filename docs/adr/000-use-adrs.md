# ADR-000: Use ADRs for decisions in the repo

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

Some decisions in this repo are expensive to reverse: the styling stack, where tokens live, what gets published as a package. The code shows _what_ was chosen but not _why_, or what was ruled out. Without a record, those reasons get lost within months and get argued again.

## Decision

Record architecture decisions as short markdown files in `docs/adr/`.

**When to write one:** the choice is hard to undo, affects more than one area of the repo, or you'd want to know the reason later. Small choices (naming, a single component's API) don't need one.

**Conventions:**

- File name: `NNN-short-kebab-title.md`, numbered in order, never reused.
- Keep it short: aim for one screen.
- Don't rewrite an accepted ADR's decision. To change course, write a new ADR and mark the old one `Superseded by ADR-NNN`.
- Status is one of: `Proposed`, `Accepted`, `Deprecated`, `Superseded by ADR-NNN`.

**Template:**

```md
# ADR-NNN: Title

- **Status:** Proposed
- **Date:** YYYY-MM-DD

## Context

What problem or force makes a decision necessary.

## Decision

What we're doing.

## Alternatives considered

What else was on the table and why it lost.

## Consequences

What gets easier, what gets harder, what follow-up work this creates.
```

## Consequences

- The reasons behind big choices are kept next to the code and versioned with it.
- Writing an ADR adds a small step before large changes.
- These docs are for people reading the repo. Design system docs shown on the site stay in `src/pages/design/`.
