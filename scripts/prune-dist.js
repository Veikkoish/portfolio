// After `astro build`: drop source PNG/JPG originals from dist when a .webp sibling exists.
// The site only references the .webp versions; originals stay in public/ for re-conversion.
import { readdir, rm } from 'fs/promises';
import { existsSync } from 'fs';
import { join, extname } from 'path';

const DIST = './dist';
const ORIGINALS = new Set(['.png', '.jpg', '.jpeg']);
let removed = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
    } else if (ORIGINALS.has(extname(entry.name).toLowerCase())) {
      const webp = full.slice(0, -extname(entry.name).length) + '.webp';
      if (existsSync(webp)) {
        await rm(full);
        removed++;
      }
    }
  }
}

await walk(DIST);
console.log(`[prune-dist] removed ${removed} unused original images`);
