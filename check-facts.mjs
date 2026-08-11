#!/usr/bin/env node
// Verify public surfaces against facts.json (the machine-readable half of BRAND.md).
//
//   node check-facts.mjs        check org profile README, org description, repo descriptions
//
// Exits 1 on drift and prints the corrected copy (plus the gh command to fix
// GitHub-side surfaces). Detect-only by design — fixing is a reviewed human act.
// This is the first slice of BRAND.md's "Automation (to build)" section.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const facts = JSON.parse(readFileSync(path.join(ROOT, "facts.json"), "utf8"));

function gh(...args) {
  return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

const surfaceText = new Map();
function getSurface(surface) {
  if (surfaceText.has(surface)) return surfaceText.get(surface);
  let text;
  if (surface === "readme") {
    text = readFileSync(path.join(ROOT, "profile", "README.md"), "utf8");
  } else if (surface === "org-description") {
    text = gh("api", `orgs/${facts.identity.orgHandle}`, "--jq", ".description");
  } else if (surface.startsWith("repo-description:")) {
    const repo = surface.split(":")[1];
    text = gh("repo", "view", `${facts.identity.orgHandle}/${repo}`, "--json", "description", "--jq", ".description");
  } else {
    throw new Error(`unknown surface: ${surface}`);
  }
  surfaceText.set(surface, text);
  return text;
}

let drift = 0;
const fixed = new Map(); // surface -> corrected text, built up across checks

for (const check of facts.checks) {
  const expected = facts.numbers[check.expect];
  let text;
  try {
    text = getSurface(check.surface);
  } catch (e) {
    console.log(`?  ${check.surface} · ${check.about} — surface unreadable (${String(e.message).split("\n")[0]})`);
    continue;
  }
  const re = new RegExp(check.pattern, "gi");
  const matches = [...(fixed.get(check.surface) ?? text).matchAll(re)];
  if (matches.length === 0) {
    console.log(`?  ${check.surface} · ${check.about} — claim not present (fine if dropped on purpose)`);
    continue;
  }
  const bad = matches.filter(m => m[1] !== expected);
  if (bad.length === 0) {
    console.log(`ok ${check.surface} · ${check.about} — ${expected}`);
  } else {
    drift++;
    console.log(`!! ${check.surface} · ${check.about} — found "${bad[0][1]}", canonical is "${expected}"`);
    let corrected = fixed.get(check.surface) ?? text;
    corrected = corrected.replace(re, m => m.replace(bad[0][1], expected));
    fixed.set(check.surface, corrected);
  }
}

if (drift) {
  console.log(`\n${drift} drifted claim(s). Corrected copy:`);
  for (const [surface, text] of fixed) {
    if (surface === "org-description") {
      console.log(`\norg description →\n  ${text}`);
      console.log(`  fix: gh api -X PATCH /orgs/${facts.identity.orgHandle} -f description='${text.replace(/'/g, "'\\''")}'`);
    } else if (surface.startsWith("repo-description:")) {
      const repo = surface.split(":")[1];
      console.log(`\n${repo} description →\n  ${text}`);
      console.log(`  fix: gh repo edit ${facts.identity.orgHandle}/${repo} --description '${text.replace(/'/g, "'\\''")}'`);
    } else {
      console.log(`\n${surface}: edit the file to the canonical numbers above`);
    }
  }
  process.exit(1);
}
console.log(`\nall surfaces match facts.json (verified ${facts.verified})`);
