// Entry program for the make.fun bounty boost-x-daily-20261209-2000.
//
// One job only: carry POSTS.json from the repository into the output
// directory, byte for byte, and exit 0. The house reads POSTS.json from the
// repository and the posts themselves from X, so nothing this program writes
// is scored — it just has to finish cleanly, twice, with the same bytes.
//
// The entry is the posts: up to 4 of our own on X, all from one public
// account, each quoting or replying directly to a different recent post of
// @makefunai, make.fun or @makefunai and one of our play codes in each
// post's own words. See README.md and POSTS.json.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

// Refuse an empty entry loudly instead of handing in nothing: an entry
// with no posts scores 0, so failing here is better than a silent pass.
try {
  const listed = JSON.parse(readFileSync(source, "utf8")) as {
    posts?: unknown;
  };
  if (!Array.isArray(listed.posts) || listed.posts.length === 0) {
    console.error("POSTS.json lists no posts: refusing to submit an empty entry.");
    process.exit(1);
  }
  // Every entry must be a real X status address, not a placeholder:
  // the house reads each post from X, so a malformed address scores 0.
  const statusAddress = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
  const handles = new Set<string>();
  const statusIds = new Set<string>();
  for (const post of listed.posts) {
    const match = typeof post === "string" ? statusAddress.exec(post) : null;
    if (!match) {
      console.error(`POSTS.json entry is not an X status address: ${String(post)}`);
      process.exit(1);
    }
    handles.add(match[1].toLowerCase());
    statusIds.add(match[2]);
  }
  // The bounty counts posts from one public account, each answering a
  // different pool post, and at most four of them.
  if (handles.size !== 1) {
    console.error(`POSTS.json mixes ${handles.size} X accounts; one entry, one account.`);
    process.exit(1);
  }
  if (statusIds.size !== listed.posts.length) {
    console.error("POSTS.json repeats a status id; each post must be distinct.");
    process.exit(1);
  }
  if (listed.posts.length > 4) {
    console.error(`POSTS.json lists ${listed.posts.length} posts; the cap is 4.`);
    process.exit(1);
  }
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
    console.error(`POSTS.json could not be read from ${source}: ${(error as Error).message}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, destination);
} catch (error) {
  console.error(
    `could not copy POSTS.json from ${source}: ${(error as Error).message}`,
  );
  process.exit(1);
}
