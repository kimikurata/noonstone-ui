# Figma ↔ code sync: cheat sheet

How to keep the Figma variables in **Noonstone UI tokens** and the token files in `noonstone-ui` matching, in both directions.

- **Day to day:** use the skill. One request handles both directions.
- **Plan B:** the manual path. It needs no Claude, no Figma connection and no paid Figma seat for requests.

---

## Before you start (both paths)

1. Open Terminal in the repo:
   ```bash
   cd ~/Documents/GitHub/noonstone-ui
   ```
2. Commit or discard any token changes in GitHub Desktop, so the sync shows up as its own diff.
3. Remember who owns what:

| Figma collection | Code file | Usually edited in |
|---|---|---|
| Primitives | `tokens/primitives.json` | Code |
| Semantic | `tokens/semantic.json` | Code |
| Theme (Light, Dark) | `tokens/modes/light.json`, `tokens/modes/dark.json` | Figma or code |

`tokens/components.json` (button tokens) is never in Figma.

---

## Automated: the `figma-token-sync` skill

Works both ways in one run.

1. Start Claude Code in `noonstone-ui`: a **Code** session on the folder in the Claude desktop app, or `claude` in Terminal.
2. Type `/mcp` and check that **figma** is connected. If not: select it → **Authenticate** → **Allow Access**.
3. Type **`/figma-token-sync`** (or "sync my tokens with Figma") and paste the Figma file link (in Figma: **Share → Copy link**).
4. Read the differences table.
5. For each row, answer **code is right** or **Figma is right**.
   - You can accept the suggested defaults in one go.
   - Renames, deletes and every Theme row get their own answer.
6. Approve the plan. The skill:
   - updates Figma (rename → create → values and aliases → delete last)
   - edits `tokens/*.json`
   - runs `npm run tokens` and `npm run typecheck`
7. Review the result in Figma's variables window and in GitHub Desktop, then commit.

No export, no zip, no `figma-export/` folder.

**Switch to the manual path when:**
- the Figma connection isn't working
- you're out of Figma MCP requests (the free Starter plan gets only a few a month)
- Claude isn't available

---

## Manual: code → Figma

1. Edit `tokens/*.json`, then run:
   ```bash
   npm run tokens
   ```
   This rewrites the files in `figma/`.
2. **Added new tokens?** Create them in Figma first, because Import mode only updates variables that already exist:
   - Open the collection → **+ Create variable**.
   - Use the exact name with `/` instead of `.`: `color.magma.500` becomes `color/magma/500`.
   - Pick the matching type (Color, Number…). The value doesn't matter yet.
3. Import each file. In Figma's variables window, right-click the mode header → **Import mode** → pick the file:

   | Collection | Column | File |
   |---|---|---|
   | Primitives | (one mode) | `figma/Primitives.tokens.json` |
   | Semantic | (one mode) | `figma/Semantic.tokens.json` |
   | Theme | Light | `figma/Theme/Light.tokens.json` |
   | Theme | Dark | `figma/Theme/Dark.tokens.json` |

   Import Primitives first: the other collections link to it.
4. Check that Theme and Semantic show **alias chips** (like `color/iron/900`), not hex values.
5. **Renamed a token?** Rename the Figma variable by hand (double-click its name).

---

## Manual: Figma → code (Theme only)

1. In Figma, change the value by **picking a primitive** (an alias), not by typing a hex value.
2. In the variables window, right-click the **Theme** collection → **Export modes**.
3. In Downloads, double-click `Theme.zip`.
4. Move the files into the repo:
   ```bash
   mkdir -p figma-export
   mv ~/Downloads/Theme/Light.tokens.json ~/Downloads/Theme/Dark.tokens.json figma-export/
   ```
5. Import:
   ```bash
   npm run figma:import
   ```
   Read any ⚠ warnings: they mean a raw hex value instead of an alias. Fix those in Figma and export again.
6. Review `tokens/modes/*.json` in GitHub Desktop, then commit.
7. Delete `Theme.zip` and the empty `Theme` folder from Downloads.

**Primitives or Semantic changed in Figma?** The manual path doesn't bring those back. Copy the value into `tokens/primitives.json` or `tokens/semantic.json` by hand, then run `npm run tokens`. Or use the skill.

---

## Never do this

- **Delete a variable and create it again to rename it.** Every layer using it loses its link. Rename it instead.
- **Delete a collection and re-import it** to "start fresh." It breaks every alias pointing to it.
- **Type hex values in Theme or Semantic.** Always pick a primitive, so the link stays.
- **Edit files in `figma/` by hand.** `npm run tokens` overwrites them.

---

## Troubleshooting

| You see | Do this |
|---|---|
| Figma: "Encountered errors importing N tokens" | Those tokens don't exist in Figma yet. Create them (manual code → Figma, step 2) and import again. |
| `ENOENT … figma-export/Light.tokens.json` | The exported files aren't in `figma-export/`, or they're named differently. Names must be exactly `Light.tokens.json` and `Dark.tokens.json`. |
| `Token "…" is in modes/light.json but not in modes/dark.json` | Add the missing token to the other mode file. |
| `Reference Errors … tries to reference …` | A `{…}` reference has a typo or points to a token that was removed. |
| Theme shows hex values instead of aliases | The Primitives collection isn't named exactly `Primitives`, or Theme was imported before Primitives. |
| The skill says the Figma tools aren't available | Type `/mcp` → **figma** → **Authenticate**. |
| "You've reached the Figma MCP tool call limit" | Out of requests for now. Use the manual path. |

---

## Which files each path uses

| File or folder | Skill | Manual path |
|---|---|---|
| `tokens/*.json` | Reads and edits | Reads and edits |
| `figma/` (generated by `npm run tokens`) | Compares against it | Code → Figma imports from it |
| `scripts/import-figma.mjs` (`npm run figma:import`) | Not run | Figma → code |
| `figma-export/` | Never used | Temporary. Safe to empty or delete |
| `.claude/skills/figma-token-sync/SKILL.md` | The instructions | Not used |

Undo: Figma changes in **File → Show version history**. Code changes with **Discard changes** in GitHub Desktop.
