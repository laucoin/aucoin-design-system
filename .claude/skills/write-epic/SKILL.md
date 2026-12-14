---
name: write-epic
description:
  Step 2 of the workflow, after refine-need. Writes a GitHub issue labelled epic for one group of components or one
  cross-component change, following .github/ISSUE_TEMPLATE/epic.yml. Use when a need is validated and covers more than
  one story.
---

# Write an epic

An epic is one group of related components, or one change across components, not split yet.

## Steps

1. Read `.github/ISSUE_TEMPLATE/epic.yml`; fill every field, in French (issues are read by the user).
2. **Goal**: what the consumer of the design system gets, one or two sentences.
3. **Components**: each `ads-` component of the catalogue covered, with the Web Awesome element it builds on.
4. **Visual source**: the pinned versions of the tokens and Web Awesome.
5. **Attack surface**: ticked as soon as a component renders user content, handles files, links or the clipboard. Then
   `/security-review` runs before the last merge.
6. **Doc and ADR**: list what must be written or updated.
7. Show the draft to the user and wait for validation before creating the issue.
8. Create the issue with label `epic`, then hand over to `write-stories`.

## Rules

- No time markers ("now", "later", "MVP") in the body.
- No validation status words ("validated", "proposed"): what is written is validated.
- One epic in progress at a time.
