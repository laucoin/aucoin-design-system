---
name: write-stories
description:
  Splits a validated epic into stories, then writes and validates them one by one as GitHub sub-issues labelled story,
  following .github/ISSUE_TEMPLATE/story.yml. Ends with the definition of ready of the epic. Use right after an epic is
  validated.
---

# Write the stories

Two loops: first **all** stories are written and validated, one by one; only then does coding start.

## Steps

1. Propose the split as a list of titles: one component (or one tool) per story, each usable in Storybook on its own, in
   dependency order. Wait for the user's validation of the list.
2. For each story, in order:
   1. Fill `story.yml`, in French: epic, goal ("En tant que …, je veux … afin de …"), components concerned.
   2. Public API: attributes, events, slots, CSS parts and custom properties.
   3. Acceptance criteria in Gherkin, one scenario per behaviour, testable in Storybook. Cover nominal, error, light and
      dark, keyboard only, French and English labels.
   4. States and errors: what the user sees and hears in each state and what they can do next.
   5. Tasks: prerequisites without value on their own, one commit each, as checkboxes. Never an issue of their own.
   6. Show the story, wait for validation, create it as a sub-issue of the epic with label `story`.
3. Check the definition of ready of the epic, box by box. Any unchecked box blocks coding.

## Rules

- A validated story is never split again.
- Target 200 to 400 lines per story, generated files excluded. Bigger: split before validation.
