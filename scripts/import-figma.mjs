// Brings light/dark colors back from Figma.
//   figma-export/Light.tokens.json  ->  tokens/modes/light.json
//   figma-export/Dark.tokens.json   ->  tokens/modes/dark.json
// Figma writes a link to another collection as a resolved color plus com.figma.aliasData.
// This turns it back into a reference like "{color.indigo.700}", so the chain stays live.
import { readFileSync, writeFileSync } from "node:fs";

const FILES = {
  "figma-export/Light.tokens.json": "tokens/modes/light.json",
  "figma-export/Dark.tokens.json": "tokens/modes/dark.json",
};

function clean(node, path = []) {
  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith("$")) continue; // group-level Figma data
    if (value && typeof value === "object" && "$value" in value) {
      const alias = value.$extensions?.["com.figma.aliasData"]?.targetVariableName;
      let result = value.$value;
      if (alias) {
        result = `{${alias.replaceAll("/", ".")}}`; // "color/indigo/700" -> "{color.indigo.700}"
      } else if (typeof result === "object" && result.hex) {
        result = result.hex;
        console.warn(`⚠ ${[...path, key].join(".")} is a raw color (${result}), not linked to a primitive.`);
      }
      out[key] = { $type: value.$type, $value: result };
    } else if (value && typeof value === "object") {
      out[key] = clean(value, [...path, key]);
    }
  }
  return out;
}

// Keep the order of the file you already have, so only real changes show up in Git.
// (Figma lists ungrouped variables like focusRing first.) New tokens go at the end.
function sameOrderAs(existing, incoming) {
  const out = {};
  for (const key of Object.keys(existing ?? {})) {
    if (key in incoming) out[key] = incoming[key];
  }
  for (const key of Object.keys(incoming)) {
    if (!(key in out)) out[key] = incoming[key];
  }
  for (const [key, value] of Object.entries(out)) {
    if (!("$value" in value)) out[key] = sameOrderAs(existing?.[key], value);
  }
  return out;
}

// Same layout as the hand-written files: one token per line.
function format(node, indent = "") {
  const inner = indent + "  ";
  const lines = Object.entries(node).map(([key, value]) =>
    "$value" in value
      ? `${inner}"${key}": { "$type": "${value.$type}", "$value": ${JSON.stringify(value.$value)} }`
      : `${inner}"${key}": ${format(value, inner)}`,
  );
  return `{\n${lines.join(",\n")}\n${indent}}`;
}

for (const [from, to] of Object.entries(FILES)) {
  const existing = JSON.parse(readFileSync(to, "utf8"));
  const tokens = sameOrderAs(existing, clean(JSON.parse(readFileSync(from, "utf8"))));
  writeFileSync(to, format(tokens) + "\n");
  console.log(`✓ ${from} -> ${to}`);
}
