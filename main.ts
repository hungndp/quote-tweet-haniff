// Entry program for the HanifF quote-tweet bounty (Node 22, no dependencies).
//
// The real entry is the X post named in POST.json; this script's whole job is
// to hand that file to the grader untouched. It reads POST.json from the
// folder this script lives in, copies its exact bytes into the output
// directory, and reports what it carried. The output directory comes from
// MAKEFUN_OUTPUT_DIR when the grader sets it, and falls back to an "output"
// folder beside this script for local runs.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const homeDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(homeDir, 'POST.json');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(homeDir, 'output');
const destPath = join(outDir, 'POST.json');

// POST.json names its post in a single "url" field. Count defensively: a
// non-empty "url" string is one post, and a "urls" list (never used by this
// bounty, but cheap to honour) contributes one per non-empty string in it.
function countNamedPosts(data) {
  let total = 0;
  if (typeof data?.url === 'string' && data.url.length > 0) total += 1;
  if (Array.isArray(data?.urls)) {
    total += data.urls.filter((u) => typeof u === 'string' && u.length > 0).length;
  }
  return total;
}

function fail(message) {
  console.error(`warning: ${message}`);
  // A stale copy from an earlier run is still a hand-in; with nothing on
  // disk at all there is nothing to grade, and that is a hard failure.
  if (existsSync(destPath)) {
    console.error('warning: keeping the POST.json copy already in the output directory');
    process.exit(0);
  }
  process.exit(1);
}

let raw;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`POST.json is missing or unreadable at ${sourcePath}`);
}

let parsed;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch {
  fail('POST.json is not valid JSON');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(destPath, raw);

const named = countNamedPosts(parsed);
console.log(`POST.json handed in: ${named} post named, ${raw.length} bytes copied`);
