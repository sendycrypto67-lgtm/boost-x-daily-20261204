// Boost X Daily — entry program for make.fun bounty boost-x-daily-20261204-0800.
// (Node 22, standard library only; no network, no clock, no files outside this repo.)
//
// The entry itself is four posts on X, all from one public account (@SendyCrypto).
// Each one quotes a different recent post of @makefunai, in its own words, and
// carries make.fun and the bounty play code. The score is the reposts, quotes
// and likes those four posts collect before the deadline; this program does not
// score anything. Its only job is mechanical: carry POSTS.json, the list of the
// four posts' addresses, from the repository root to /output/POSTS.json, where
// the house reads it and then reads every post from X itself.
//
// The file is copied byte for byte, so the two runs the grader performs always
// produce identical output. Before copying, the program sanity-checks the list:
// it must parse as {"posts": [...]} with 1 to 4 items, each one a plain X status
// address (https://x.com/<handle>/status/<digits>), all from the same handle.
// A list that fails any of those checks makes the program exit 1 with a plain
// message, so a bad list is caught here instead of at the gate.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_FILE = 'POSTS.json';

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, POSTS_FILE);
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not be read from ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('must be a JSON object of the form {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
}

// Strict shape: the list file carries nothing but the posts list, so a stray
// key from an edit (a draft URL, a note, a second list) is caught here
// instead of silently riding along to the gate.
const topKeys = Object.keys(parsed as Record<string, unknown>);
if (topKeys.length !== 1 || topKeys[0] !== 'posts') {
  fail(`must have exactly one top-level key "posts", got: ${topKeys.join(', ') || '(none)'}`);
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('"posts" must be a list of 1 to 4 post addresses');
}

// X post addresses are always https in practice; an http address would be a
// typo in a hand-copied link, so refuse it here instead of at the gate.
const ADDRESS = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/]+)\/status\/(\d+)$/;
for (const item of posts) {
  if (typeof item !== 'string' || !ADDRESS.test(item)) {
    fail(`not an X post address: ${String(item)}`);
  }
}

// One entry, one account: every post in the list must share a handle, or the
// gate's entry_link check would refuse the entry for mixed accounts.
const handles = posts.map((item) => ADDRESS.exec(item as string)?.[3] ?? '');
if (new Set(handles).size > 1) {
  fail(`all posts must come from one X account, got: ${[...new Set(handles)].join(', ')}`);
}

// The house reads a post named twice only once, so a duplicate in the list
// would silently waste one of the four slots; refuse it here instead.
// Normalise on handle + status id, so the same post spelled through
// www.x.com, mobile.x.com or twitter.com still counts as one post.
const seen = new Set<string>();
for (const item of posts as string[]) {
  const m = ADDRESS.exec(item);
  const key = m ? `${m[3].toLowerCase()}/${m[4]}` : item;
  if (seen.has(key)) {
    fail(`post named twice in the list: ${item}`);
  }
  seen.add(key);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, POSTS_FILE), raw);
