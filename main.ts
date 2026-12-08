// Entry program for the make.fun bounty boost-x-daily-20261208-2000 (Node 22, standard library only).
// It reads POSTS.json from the repository, checks it names 1 to 4 distinct X status addresses, and copies it
// unchanged to the output directory. The posts themselves are the entry; nothing written here is scored.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// x.com or twitter.com (www. or mobile. allowed), /<handle>/status/<id> or /i/web/status/<id>; the id is digits only,
// and a query or fragment after it is read past, as the house reads it.
const STATUS_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:([A-Za-z0-9_]{1,15})|i\/web)\/status\/(\d{1,20})(?:[/?#]|$)/;

// This bounty's window. Posts outside it are refused by the house, but this program only warns: the gate is the
// house's, and a warning here must never fail a run.
const OPENS_AT = Date.parse('2026-12-08T20:00:00.000Z');
const CLOSES_AT = Date.parse('2026-12-09T20:00:00.000Z');
const TWITTER_EPOCH_MS = 1288834974657n;

/** The time an X post was made, read from its snowflake id (the top bits hold ms since X's epoch). */
function postedAt(id: string): number {
  return Number((BigInt(id) >> 22n) + TWITTER_EPOCH_MS);
}

function fail(msg: string): never {
  console.error(`POSTS.json: ${msg}`);
  process.exit(1);
}

function warn(msg: string): void {
  console.error(`POSTS.json (warning): ${msg}`);
}

// The X account this entry's posts come from; a post under another handle only warns (the house reads the author).
const ENTRY_ACCOUNT = 'postduluaja';

let raw: Buffer;
try {
  raw = readFileSync(join(BOT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`could not be read from ${BOT_DIR} (${(err as Error).message})`);
}
let doc: unknown;
try {
  doc = JSON.parse(raw.toString('utf8').replace(/^﻿/, ''));
} catch (err) {
  fail(`not valid JSON (${(err as Error).message})`);
}
const posts = (doc as { posts?: unknown })?.posts;
if (!Array.isArray(posts)) fail('needs the list form {"posts": [...]}');
if (posts.length < 1 || posts.length > 4) fail(`names ${posts.length} posts; 1 to 4 are allowed`);

const seen = new Set<string>();
const handles = new Set<string>();
for (const [i, item] of posts.entries()) {
  const n = i + 1;
  if (typeof item !== 'string') fail(`item ${n} is not a string`);
  const m = STATUS_URL.exec(item.trim());
  if (!m) fail(`item ${n} is not an x.com status address: ${item}`);
  const [, handle, id] = m;
  if (handle?.toLowerCase() === 'makefunai') fail(`item ${n} is @makefunai's own post; name your own posts`);
  if (seen.has(id)) fail(`item ${n} repeats post ${id}`);
  seen.add(id);
  if (handle) {
    handles.add(handle.toLowerCase());
    if (handle.toLowerCase() !== ENTRY_ACCOUNT) warn(`item ${n} is under @${handle}, not this entry's @${ENTRY_ACCOUNT}`);
  }

  const at = postedAt(id);
  if (at < OPENS_AT || at >= CLOSES_AT) {
    warn(`item ${n} (post ${id}) was made ${new Date(at).toISOString()}, outside the bounty's window`);
  }
}
if (handles.size > 1) warn(`posts name ${handles.size} handles (${[...handles].join(', ')}); all must be one X account`);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
console.log(`POSTS.json: ${seen.size} post(s) checked and copied`);
