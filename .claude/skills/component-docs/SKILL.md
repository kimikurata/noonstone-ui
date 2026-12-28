---
name: component-docs
description: Run this skill yourself when the user asks about a component's props, API, or usage. It looks up the components of a project with Storybook, with their props and usage examples as Storybook documents them, to answer such a question or to reuse existing components instead of building duplicates.
---

## Prerequisites

1. Storybook must be installed in the project. If it is not, read the components' source files instead.
2. Storybook must be 11.0 or later. An 11.0 prerelease (`11.0.0-alpha.x`, `-beta.x` or `-rc.x`) or a canary build (`0.0.0-pr-*`) also counts. If it is older, invoke the `/storybook-upgrade` skill only after the user explicitly approves an upgrade; until then, read the components' source files instead.

## Look it up

Run every Storybook CLI command from the package where Storybook is installed (in a monorepo often a leaf package such as `packages/ui`).

Run `npx storybook skills component-docs` in a command of its own before you read any component's source, and read its output: it lists the commands that show this project's components, props, and usage examples, and when to use them.

## Answer format

The user should get the answer with a quick look. Keep it short and use this shape, one block per component:

~~~md
### Button

**Variants:** `emphasis` (default) · `subtle` · `neutral`

| Prop | Type | Default |
|---|---|---|
| `variant` | `"emphasis" \| "subtle" \| "neutral"` | `"emphasis"` |
| `disabled` | `boolean` | — |

```tsx
<Button variant="subtle">Cancel</Button>
```

> ⚠️ Props table may be incomplete: <one-line reason>.
~~~

Rules:

- **Answer first.** Start with the direct answer, such as the variants or the one prop asked about. No intro sentence.
- **Use a table for props.** Use the columns Prop | Type | Default, and add a Notes column only when a prop needs one. Mark props that come only from a story, not the docs, with a short note such as "from story".
- **Give one code block** with at most 4 lines, one per main variant or state. Don't repeat each story as its own block.
- **Keep caveats to one line each.** Don't paste CLI warnings. Put each caveat in a single `>` line at the end and offer to fix it in a few words.
- **Leave out:** story IDs, the commands you ran, import paths that are obvious, and text that restates the table.
- **Keep the reply under about 15 lines** for a single component, not counting the table and code.
