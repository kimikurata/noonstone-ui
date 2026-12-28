# Noonstone UI

A small React UI library built on design tokens, with light and dark mode.

**Components and docs:** https://kimikurata.github.io/noonstone-ui/

## Install

```bash
npm install noonstone-ui
```

Noonstone UI needs React 18 or 19 in your app.

## Use

```tsx
import "noonstone-ui/styles.css";
import { Button, Typography } from "noonstone-ui";

export default function App() {
  return (
    <>
      <Typography variant="heading1">Hello</Typography>
      <Button variant="emphasis">Continue</Button>
    </>
  );
}
```

Import `noonstone-ui/styles.css` once, at the top of your app.

## Dark mode

The colors follow the person's system setting. To force a theme, set `data-theme` on `<html>` or on any section:

```html
<html data-theme="dark">
```

## Design tokens

Use `token()` to read a design token in your own styles. Your editor autocompletes every name:

```tsx
import { token } from "noonstone-ui";

<p style={{ color: token("semanticColor.text.subtle") }}>Supporting text</p>
```

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).
