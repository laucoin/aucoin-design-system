# Review checklist

Every check has an id. The reviewer answers each one: `pass`, `fail` or `n/a`, with the file and line that proves it. A
check answered without evidence counts as `fail`. "Tool" means a blocking automated check already enforces it: the
reviewer only confirms the check ran green.

## W. Web components

| Id  | Check                                                                                                             | How to verify                                                     | Rule      |
| --- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------- |
| W1  | A new `ads-` component is needed: Web Awesome themed by the tokens is not enough                                  | The one-sentence reason for each new component                    | CLAUDE.md |
| W2  | Built on the closest Web Awesome element when one exists                                                          | Compare with Web Awesome's elements of the pinned version         | CLAUDE.md |
| W3  | Every attribute, property, event, slot, CSS part and custom property is documented in French JSDoc                | Read the JSDoc of each public member                              | CLAUDE.md |
| W4  | Events prefixed `ads-`; attributes reflect their properties                                                       | Read `@property` and dispatched events                            | CLAUDE.md |
| W5  | Public API removed or renamed only in a PR titled with `!` whose summary ends with a `BREAKING CHANGE:` paragraph | Compare public members with `main`; read the PR title and summary | CLAUDE.md |
| W6  | Form controls are form-associated: value, validity, reset and disabled handled                                    | Read the form callbacks                                           | CLAUDE.md |
| W7  | Runtime dependencies are Lit, Web Awesome and the tokens only                                                     | Read `dependencies` in `package.json`                             | CLAUDE.md |

## D. Visual source

| Id  | Check                                                                        | How to verify                                                        | Rule      |
| --- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------- |
| D1  | No colour, size, font, radius, shadow or duration written in a component     | Grep `#[0-9a-f]{3,8}`, `px`, `rem`, `ms`, `rgb(`, `hsl(` in the diff | CLAUDE.md |
| D2  | Tokens and Web Awesome pinned on an exact version, never a range or a branch | Read `package.json`                                                  | CLAUDE.md |
| D3  | Light and dark both handled                                                  | Read the dark mapping of every touched custom property               | CLAUDE.md |
| D4  | A tokens, Lit or Web Awesome bump is alone in its PR                         | Read the commits of the PR                                           | CLAUDE.md |

## X. Accessibility (WCAG 2.2 AA)

| Id  | Check                                                                                                     | How to verify                                      | Rule      |
| --- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | --------- |
| X1  | The ARIA Authoring Practices pattern of the component: roles, states, keyboard interactions               | Compare with the pattern; the PR says it was tried | CLAUDE.md |
| X2  | Every control has an accessible name; errors identified in text and announced (3.3.1, 3.3.2, 4.1.3)       | Read labels, `aria-*` and live regions             | CLAUDE.md |
| X3  | Focus visible, not hidden, in reading order; everything reachable with the keyboard (2.1.1, 2.4.3, 2.4.7) | The PR says it was tried keyboard only             | CLAUDE.md |
| X4  | Text contrast 4.5:1, large text 3:1, UI parts and focus rings 3:1, in light and dark (1.4.3, 1.4.11)      | Ratios computed and given in the PR                | CLAUDE.md |
| X5  | Colour never the only signal (1.4.1)                                                                      | Read error and state styles                        | CLAUDE.md |
| X6  | Reflow at 320 px, text at 200 %, targets 24 × 24 px (1.4.4, 1.4.10, 2.5.8)                                | The PR says it was tried at 320 px and 200 % zoom  | CLAUDE.md |
| X7  | Animations stop under `prefers-reduced-motion` (2.3.3)                                                    | Read the animated styles                           | CLAUDE.md |

## I. Labels

| Id  | Check                                                                       | How to verify                          | Rule      |
| --- | --------------------------------------------------------------------------- | -------------------------------------- | --------- |
| I1  | No hard-coded text inside a component: every label is a translation key     | Grep text nodes in touched templates   | CLAUDE.md |
| I2  | Every new key exists in French and English, and the consumer can replace it | Compare the French and English entries | CLAUDE.md |
| I3  | Storybook, JSDoc and comments in French                                     | Read touched stories and comments      | CLAUDE.md |

## G. Security

| Id  | Check                                                                | How to verify                               | Rule      |
| --- | -------------------------------------------------------------------- | ------------------------------------------- | --------- |
| G1  | No script, font or style loaded from a CDN                           | Grep `http` in touched files                | CLAUDE.md |
| G2  | User content never rendered as HTML: no `unsafeHTML`, no `innerHTML` | Grep `unsafeHTML`, `innerHTML`, `unsafeSVG` | CLAUDE.md |
| G3  | Links opened in a new tab carry `rel="noopener noreferrer"`          | Grep `target="_blank"`                      | CLAUDE.md |
| G4  | No secret or token committed                                         | Grep `token`, `secret`, `_authToken`        | CLAUDE.md |

## T. Tooling

| Id  | Check                                                                                                                 | How to verify                             | Rule      |
| --- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | --------- |
| T1  | Shell scripts and workflow steps fail on error, quote every variable, never interpolate `${{ }}` inputs inside `run:` | Read each touched script and `run:` block | CLAUDE.md |
| T2  | Workflows declare the fewest `permissions:` they need                                                                 | Read each touched workflow                | CLAUDE.md |
| T3  | Every new command, script or variable is documented in `CLAUDE.md` or `README.md`                                     | Grep the new names in both files          | CLAUDE.md |
| T4  | The type of the PR title matches the version the PR announces                                                         | Read the PR title and the PR template     | CLAUDE.md |

## S. Simplicity

| Id  | Check                                                                        | How to verify                                | Rule      |
| --- | ---------------------------------------------------------------------------- | -------------------------------------------- | --------- |
| S1  | Every new file, property or dependency answers the need of the issue (YAGNI) | Map each new file to an acceptance criterion | CLAUDE.md |
| S2  | Clean code: one job per component, names that say what things are, no `any`  | Read touched files                           | CLAUDE.md |
| S3  | No comment outside the allowed French ones, no dead or commented-out code    | Grep `/*`, `//`, `<!--` in the diff          | CLAUDE.md |
| S4  | Formatting                                                                   | Tool: `pnpm format:check`                    | CLAUDE.md |
