# Noonstone UI

A small tokenized React UI library. Design tokens live in `tokens/*.json`; `npm run tokens` builds them.

@AGENTS.md

## Answering component questions

When you answer a question about a component's props, API, variants or usage (from `/component-docs` or the source), make it short and quick to scan:

- Start with the answer, with no intro sentence.
- Give one block per component: a **Variants:** line, a props table (Prop | Type | Default, plus Notes only when needed), and one code example of at most 4 lines.
- Mark props seen only in a story with "from story".
- Put each caveat in a single `>` line at the end, never a pasted CLI warning, and offer the fix in a few words.
- Leave out story IDs, the commands you ran, and text that repeats the table.
- Keep it to about 15 lines per component, not counting the table and code.