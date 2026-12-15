# CLAUDE.md

Aucoin design system of Luc Aucoin: web components prefixed `ads-`, built with Lit on Web Awesome (ADR-002). Every
visual value comes from `@laucoin/aucoin-design-tokens`, pinned on an exact version. Plain web components, usable from
any framework or none; no wrapper per framework (ADR-004).

The target catalogue is ADR-003, delivered epic by epic. No component exists yet.

## Open decisions

Not decided yet; never assume an answer. Each one is settled with the user, then recorded by `write-adr`.

- How the tokens reach Web Awesome: one theme file mapping tokens to `--wa-*`, or tokens consumed directly.
- Which Web Awesome edition and version are pinned.

## Languages

| What                                                                   | Language                     |
| ---------------------------------------------------------------------- | ---------------------------- |
| Code: tags, files, attributes, events, CSS parts and custom properties | English                      |
| Anything read by an AI: CLAUDE.md, skills, agents, prompts             | English                      |
| Talking with the user                                                  | French                       |
| README, ADRs, issues, PRs, commit summaries, comments and JSDoc        | French                       |
| Storybook: stories, descriptions, documentation pages                  | French                       |
| Labels inside a component (close, copy, previous page…)                | French first, English always |
| Technical terms inside French text (commit, slot, PR…)                 | English                      |

## Structure

| Path        | Content                                           |
| ----------- | ------------------------------------------------- |
| `docs/adr/` | One decision per file, `NNN-title.md`, in French  |
| `.claude/`  | Agents, skills and permissions of this repository |
| `.github/`  | Issue and PR templates, workflows, Dependabot     |

## Component rules

- One component = one custom element `ads-<name>`, one folder, its story, its tests. Built on the closest Web Awesome
  element when one exists; a Lit element of its own only when Web Awesome has nothing close.
- No colour, size, font, radius, shadow or duration written in a component: tokens through CSS custom properties only
  (`--wa-*` fed by the tokens, `--ads-*` for what Web Awesome does not cover). Light and dark both handled.
- Public API, each item documented in French JSDoc for the custom elements manifest: attributes reflecting properties,
  events prefixed `ads-`, slots, CSS parts, custom properties. Removing or renaming any of them is a breaking change.
- Accessibility: WCAG 2.2 AA in light and dark; the ARIA Authoring Practices pattern of the component; keyboard only;
  form controls associated with their form; labels and errors announced.
- Every internal label exists in French and English, French by default, and can be replaced by the consumer.
- Runtime dependencies: Lit, Web Awesome and the tokens only. No script, font or style loaded from a CDN.
- `ads-character` draws the characters (Athéna, Héphaïstos, Hermès, Némésis) from the SVG of the tokens package.

## Versions

- PRs are squash-merged: the PR title becomes the one commit on `main`. semantic-release computes the version from those
  commits, sets the tag `X.Y.Z` without a `v` prefix, writes the release notes and publishes the package. Nobody sets a
  tag by hand (ADR-004, ADR-005). The repository allows squash only, with `PR_TITLE` as commit title and `PR_BODY` as
  commit message: keep it so.
- Major: `!` after the type in the PR title, and a `BREAKING CHANGE:` paragraph, last in the PR summary, saying what to
  change, for any public API removed or renamed. Minor: `feat`, a component or an option added. Patch: `fix`, `perf` or
  `revert`, a behaviour or a rendering fixed. `build`, `chore`, `ci`, `docs`, `refactor`, `style`, `test`: no release.
- Every PR says which bump it calls for; the type of its title must match it.
- Package `@laucoin/aucoin-design-system` on GitHub Packages; Storybook on GitHub Pages. Both are published by CI only.
- Tokens, Lit, Web Awesome, npm and GitHub Actions bumps come from Dependabot PRs; the user merges them by hand, never
  an automatic merge. Dependabot PRs are exempt from the issue, branch and commit naming rules below. A tokens, Lit or
  Web Awesome bump is a dedicated PR, never mixed with a component change.
- TypeScript stays on 6.0 while typescript-eslint does not support TypeScript 7; Dependabot ignores its majors.

## Way of working

Entries: a raw need → `refine-need`; an existing issue → `check-issue`; then `deliver-issue`.

- Epic = one group of related components (forms, navigation, feedback…) or one cross-component change; story = one
  component or one tool, 200 to 400 lines excluding generated files; task = one commit, a checkbox in its story. A small
  fix is a single issue.
- The AI proposes the epic, then each story; the user validates each one before any code.
- One issue = one branch `<owner>/<type>/<issue number>` (`feat`, `fix`, `refactor`, `docs`, `chore`…): owner `claude`
  for the AI (`claude/feat/4`), the user's git login for the user (`laucoin/feat/4`), no slug, based on `main`, and one
  PR into `main` titled like a commit, `<type>(#<issue>): <summary in French>` (`feat(#4): ajoute le bouton`), whose
  summary starts with `Closes #<issue>`. No stacked PRs.
- Conventional Commits with the issue number: `feat(#15): …`, plus the task number: `feat(#15-2): …`. At most 5 commits
  per PR, each one builds. Review feedback fixes the faulty commit (`git commit --fixup`, then
  `git rebase --autosquash main`). The commits of a PR follow the same convention; only its title and summary reach
  `main`.
- `.github/` templates for PRs, epics, stories and bugs; never an improvised format.
- Design: the AI proposes and takes initiative; the `ui-designer` and `web-components` agents challenge every component
  before it is written. Implementation: what the issue requires, nothing more.
- The AI refuses "everything at once" and brings the user back to one issue at a time.

| Agent            | Use                                                                             |
| ---------------- | ------------------------------------------------------------------------------- |
| `ui-designer`    | Challenges the tokens mapping, states, light and dark, accessibility and labels |
| `web-components` | Challenges the public API, the Web Awesome reuse and the cost in size           |
| `reviewer`       | Fresh-context review of a diff, from `review-code`                              |

Skills: `refine-need`, `write-epic`, `write-stories`, `check-issue`, `deliver-issue`, `review-code`, `write-adr`.

## Expected code

Clean, dumb code: the simplest thing that works, readable by someone who did not write it. KISS, YAGNI.

- Web Awesome and the tokens first; custom code only when neither fits.
- Small components with one job; shared behaviour in a plain function before a mixin or a base class.
- Names say what things are; no abbreviation outside the `ads-` prefix.
- Shell scripts and workflow steps fail on error and quote every variable; workflows never interpolate `${{ }}` inside
  `run:` and declare the fewest `permissions:` they need.
- User content never rendered as HTML (`unsafeHTML`, `innerHTML`); a link opened in a new tab carries
  `rel="noopener noreferrer"`.
- No magic values, no dead code, no commented-out code, no `any`; comments only in French, only for a why the code
  cannot say.

## Review before PR

1. Automated checks, blocking: `pnpm format:check`, `pnpm typecheck` (TypeScript strict), `pnpm lint` (ESLint with
   typescript-eslint strict, `lit` and `wc`).
2. Every touched component tried in Storybook, light and dark, keyboard only.
3. Then one AI review of the diff (`review-code` skill). Each blocker cites its rule or ADR.
4. Epic flagged "attack surface" (user content rendered, files, links, clipboard): `/security-review` on the diff.

Planned blocking checks, each added by its own story: Vitest in a browser, axe in Storybook, size budget per component.

## Setup

- Node through NVM (`.nvmrc`), pnpm installed globally (it then follows `packageManager`).
- `@laucoin/*` packages come from GitHub Packages: the repository `.npmrc` maps the scope, with no credential (pnpm
  ignores credentials of a repository `.npmrc`). Authentication: `//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}`
  in the user's `~/.npmrc`, then `NODE_AUTH_TOKEN=$(gh auth token) pnpm install` with a `read:packages` scope; in CI,
  `setup-node` with the workflow's `GITHUB_TOKEN`. Dependabot reads them with the `DEPENDABOT_PACKAGES_TOKEN` Dependabot
  secret, a classic PAT with `read:packages` set by the owner; without it, every npm update fails.
- pnpm refuses any version published less than a day ago. Only `@laucoin/*`, published by our own CI, is exempt
  (`pnpm-workspace.yaml`); never add another exemption, even one pnpm writes by itself: pin an older version instead.
- Line length: 120 everywhere, set once in `.editorconfig` and mirrored by Prettier (`proseWrap: always` for Markdown);
  only tables may exceed it. Tabs, except YAML whose specification forbids them.
- Formatted by Prettier: `pnpm format`; the `pre-commit` hook checks the staged content of each file.
- `git config core.hooksPath .githooks`: enables the hooks. `commit-msg` enforces Conventional Commits, fills
  `<type>(#<issue>)` from the branch name and keeps the body; `pre-push` asks for confirmation before pushing to `main`,
  force pushing (except on `claude/` branches) or deleting a remote branch or tag, and aborts without a terminal.

## AI permissions

Allowed without asking: create, edit, move and close issues and sub-issues; create `claude/` branches, write code,
commit and push on them, force push with `--force-with-lease` on them only (never `main`, a user's branch or a tag);
open and update pull requests; answer and resolve review threads; read `laucoin/aucoin-design-tokens`,
`laucoin/aucoin-habitat` and `laucoin/aucoin-keycloak` for reference.

Forbidden, unless the user asks explicitly in the conversation:

- Reading or writing outside this repository on the local machine.
- Merging a pull request.
- Changing repository settings (branches, rules, merge options, secrets, webhooks, Pages, packages): say what to change,
  the user does it.
- Writing to any other repository.
- Touching the user's account settings (GitHub, npm, any service).
- Creating, editing, moving or deleting a release, a tag or a published package version.

`.claude/settings.json` enforces what a tool can block; this section is the rule for the rest.

## Forbidden

- Pushing to `main` outside a PR.
- Publishing the package or Storybook by hand.
- Copying a component from another design system instead of writing it to these rules.
- Settling an open decision without the user.
- Adding a dependency, component or abstraction for an assumed need.
- Committing a secret, `.env` or `.npmrc` with a token.
