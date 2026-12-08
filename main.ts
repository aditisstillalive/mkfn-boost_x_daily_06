// Entry program for the make.fun bounty boost-x-daily-20261208-2000 (Node 22, standard library only).
// It reads POSTS.json from the repository, checks it names 1 to 4 distinct X status addresses, and copies it
// unchanged to the output directory. The posts themselves are the entry; nothing written here is scored.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const STATUS_URL = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:([A-Za-z0-9_]{1,15})|i\/web)\/status\/(\d+)/;

function fail(msg: string): never {
  console.error(`POSTS.json: ${msg}`);
  process.exit(1);
}

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'));
let doc: unknown;
try {
  doc = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`not valid JSON (${(err as Error).message})`);
}
const posts = (doc as { posts?: unknown })?.posts;
if (!Array.isArray(posts)) fail('needs the list form {"posts": [...]}');
if (posts.length < 1 || posts.length > 4) fail(`names ${posts.length} posts; 1 to 4 are allowed`);

const seen = new Set<string>();
for (const [i, item] of posts.entries()) {
  if (typeof item !== 'string') fail(`item ${i + 1} is not a string`);
  const m = STATUS_URL.exec(item);
  if (!m) fail(`item ${i + 1} is not an x.com status address: ${item}`);
  const id = m[2];
  if (seen.has(id)) fail(`item ${i + 1} repeats post ${id}`);
  seen.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
console.log(`POSTS.json: ${seen.size} post(s) checked and copied`);
