---
name: figma-token-sync
description: Sync design tokens both ways between this repo and the Figma variables in the "Noonstone UI tokens" file. Compares them, reports every difference, and after the user decides which side is right, updates Figma (create, update, rename, deprecate or delete variables) and/or pulls Figma's changes into tokens/*.json. Use when the user asks to sync, check, diff, compare, push or pull tokens or variables, says they changed something in Figma, or when a Figma "Import mode" fails because variables are missing.
---

# Figma token sync

Keeps the Figma variables and the token files in this repo in step, in both directions:
- **Code → Figma:** creates, updates, renames, deprecates or deletes Figma variables.
- **Figma → code:** brings changes made in Figma into `tokens/*.json`, then rebuilds.

Nothing changes on either side until the user has seen the differences and said which side is right.

## What lives where

| Figma collection | Modes | Expected values come from | Built from |
|---|---|---|---|
| `Primitives` | one mode | `figma/Primitives.tokens.json` | `tokens/primitives.json` |
| `Semantic` | one mode | `figma/Semantic.tokens.json` | `tokens/semantic.json` |
| `Theme` | `Light`, `Dark` | `figma/Theme/Light.tokens.json`, `figma/Theme/Dark.tokens.json` | `tokens/modes/light.json`, `tokens/modes/dark.json` |

Component tokens (`tokens/components.json`) are not in Figma. Ignore them, except when checking
whether a renamed or deleted token is still used (see step 5).

The `figma/*.tokens.json` files are already in Figma's format: names use `/` in Figma (`color/indigo/500`),
colors carry a `hex`, dimensions are `{ "value": 16, "unit": "px" }`, and an alias is the
`com.figma.aliasData` extension with `targetVariableSetName` (the collection) and `targetVariableName`.

## Why renames and deletes need care

Designs use a Figma variable by its internal ID, not its name:
- **Renaming** a variable keeps every layer that uses it linked. It's safe.
- **Deleting** a variable unlinks every layer that uses it; they fall back to a fixed raw value.
  If the file is published as a library, other files can use it too, and you can't see those from here.
- **Deleting and creating it again under a new name** looks like a rename but breaks every link. Never do this.

Code is the same in reverse: components and CSS use a token by its name, so a token renamed or removed
in Figma breaks the code that uses it unless that code is updated too.

Neither side can tell a rename from a delete plus an add, so this skill detects probable renames and asks.

## Steps

### 1. Check the setup
- Confirm you're in the `noonstone-ui` repo (it has `tokens/`, `scripts/build-tokens.mjs` and
  `scripts/import-figma.mjs`).
- Run `git status`. If `tokens/` has uncommitted changes, tell the user and suggest committing first,
  so every change this skill makes shows up as its own reviewable diff.
- Confirm the Figma MCP tools are available. If they aren't, stop and tell the user to connect Figma:
  type `/mcp`, select **figma**, choose **Authenticate** (Lesson 3b, Step 8).
- Use the "Noonstone UI tokens" Figma file:
  https://www.figma.com/design/nP8RMWIUu7qUpSARJWAtan/Noonstone-UI-tokens (file key `nP8RMWIUu7qUpSARJWAtan`).
  Only if the user gives a different link, use that one instead.
- Before any `use_figma` call, load the Figma `figma-use` skill and start a Figma session for the file,
  as the Figma MCP server's instructions require.

### 2. Rebuild the expected state
Run `npm run tokens`. If it fails, stop and show the error: the token files have a problem to fix first.
Then read the four `figma/*.tokens.json` files and flatten each into a list of
`collection / mode / variable name / type / expected value or alias target`.

Type mapping (token `$type` → Figma variable type):
`color` → COLOR, `dimension` → FLOAT (the px number), `number` → FLOAT, `fontFamily` → STRING.
(`fontWeight` is already written as `number` in these files.)

### 3. Read what's in Figma (read-only)
With `use_figma`, read all local variable collections and variables: for each variable its collection,
name, resolved type, and the value for each mode. For an alias, record the target variable's name and
its collection, and also the resolved value. Change nothing in this step.

### 4. Compare and report
Show the user one table of differences, grouped like this:

| Kind | Meaning |
|---|---|
| **Missing in Figma** | In the code files, not in the Figma collection |
| **Missing in code** | In Figma, not in the code files |
| **Different value** | Both exist, but the color, number or font differs |
| **Different alias** | Both are aliases, but they point to different variables |
| **Raw value instead of alias** | One side links to a primitive; the other has a typed value |
| **Wrong type** | Same name, different variable type |
| **Probable rename** | A name exists only on one side and a new name only on the other, in the same collection, with the same type and the same value or alias in every mode |
| **Missing collection or mode** | e.g. no `Theme` collection, or no `Dark` mode |

Compare colors by hex, case-insensitively. Match probable renames before listing anything as
**Missing in Figma** or **Missing in code**, so a rename never shows up as a delete plus an add.

Variables in a `_deprecated/` group were deprecated on purpose in an earlier run. Don't list them as
differences; just say how many there are and how many layers still use them, so the user can delete
them once nothing does.

For each variable that exists only in Figma, count how many layers in this file use it (scan the pages
for nodes whose bound variables point to it). Say clearly that this count can't include other files
that use the file as a library.

If there are no differences, say so and stop.

### 5. Ask which side is right, for each difference
For every row, ask: **code is right** (update Figma) or **Figma is right** (update the code).
Suggest a default to make this quick, and let the user accept all the defaults at once, except for
renames and deletions, which always need their own answer:
- **Theme:** no default. Designers change these in Figma on purpose, so always ask.
- **Primitives and Semantic:** default to code. They're usually edited in code.
- **Can't come from Figma:** a font family (Figma holds one name; the code has a fallback list) and a
  line height (the code uses a multiplier like `1.2`). If the user says Figma is right for one of these,
  explain why it has to be changed in the code by hand, and leave it.

For a **probable rename**, ask the user to confirm it, and which side's name is right.
- Code's name is right: rename the Figma variable (never delete and recreate it).
- Figma's name is right: rename the token in the code. Before that, search for every use of the old
  name (`{…}` references in `tokens/*.json`, `var(--noon-…)` in `src/**/*.css`, `token("…")` in
  `src/**/*.tsx`) and list them, because they need the new name too.
- Not a rename: treat it as one **Missing in Figma** and one **Missing in code**.

For a variable **missing in code** (exists only in Figma), offer:
- **Add it to the code** (Figma is right).
- **Deprecate it in Figma:** rename it into a `_deprecated/` group, for example
  `_deprecated/color/magma/500`. Layers stay linked, designers can relink to the replacement, and it can be
  deleted later. Recommend this when layers use it or the file is a library.
- **Delete it in Figma:** recommend only when no layer uses it and the file isn't a library.
- **Keep it** as it is.

For a token **missing in Figma** (exists only in code), offer **create it in Figma**, or **remove it from
the code** (Figma is right). Before removing, search for every use of it, as for a rename, and list them.

For a **missing collection or mode**, or one with a different name, ask before creating or renaming it.
Never delete a collection or a mode.

Then show the final plan in two lists, **Will change in Figma** and **Will change in code**, and wait
for the user's go-ahead.

### 6. Update Figma (the "code is right" items)
With `use_figma`, in as few calls as practical, in this order:
1. **Rename** the variables to rename: set the variable's name. Its ID stays the same, so every layer
   stays linked. Do this first, so the renamed variables count as existing in the next steps.
2. **Deprecate** the variables to deprecate: rename them into the `_deprecated/` group.
3. **Create** missing variables in the right collection, with the right type and the exact name.
4. **Set values** for every mode. Colors as `{ r, g, b, a }` from 0 to 1 (convert from the hex),
   dimensions and numbers as plain numbers, font families as strings.
5. **Set aliases** with a variable alias to the target variable, found by its name in its collection.
   Primitives first, then anything that aliases them.
6. **Delete** only the variables the user chose to delete, last.

### 7. Update the code (the "Figma is right" items)
**Theme:** edit `tokens/modes/light.json` and `tokens/modes/dark.json` directly, with the same rules as
`scripts/import-figma.mjs` (the manual path from Lesson 3, Step 7), so both paths give the same result:
- An alias becomes a reference: `color/iron/300` → `"{color.iron.300}"`.
- A raw color becomes its hex, and you warn the user: "⚠ semanticColor.text.success is a raw color (#B3F0D9),
  not linked to a primitive."
- Keep each file's layout (one token per line, `{ "$type": "color", "$value": "…" }`) and order.
  A new token goes at the end of its group, in **both** files.
- Change only the approved rows. Don't write `figma-export/`; that folder is only for the manual path.

**Primitives and Semantic:** edit only the approved tokens' `$value` in `tokens/primitives.json` or
`tokens/semantic.json`, keeping the file's layout (one token per line) and order. A color comes back as
its hex, a dimension as `"16px"`, a number as a string like `"1.5"`. A reference stays a reference.

**Renames and removals in code:** rename or remove the token in its `tokens/*.json` file, and update
every use you listed in step 5. If you're not sure how to update a use, list it for the user instead.

Then run `npm run tokens` and `npm run typecheck`. If either fails,
show the error and stop.

### 8. Verify and report
Read Figma again and repeat the comparison: there should be no differences left, apart from any the
user chose to keep. Then show:
- **Figma:** what was created / updated / renamed / deprecated / deleted.
- **Code:** the output of `git diff --stat` and `git diff tokens/`, so the user can review every
  changed line.

Don't commit. Suggest a commit message, and let the user review and commit in GitHub Desktop.

## Rules
- Never change anything, in Figma or in the code, before the user has seen the differences and approved.
- Ask about renames and deletions one by one. Never apply them on a single "yes to everything".
- Never delete a variable and create it again to change its name: rename it.
- Never delete a collection or a mode.
- Always link with aliases where the other side has a reference. Never put a hex where an alias belongs.
- Figma → code follows the same rules as `scripts/import-figma.mjs`: references, not hex; same order and layout.
- In the Theme collection, report any color whose Light and Dark values are the same, so a designer can
  check whether Dark was forgotten.
- Never commit. The user reviews the diff and commits.
- Mention that Figma changes can be undone with **File → Show version history**, and code changes with
  **Discard changes** in GitHub Desktop.