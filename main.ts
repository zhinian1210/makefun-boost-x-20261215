// Boost X entry for the round opened 2026-12-14 (slug boost-x-daily-20261214-2000).
// The entry is the four quote posts listed in POSTS.json; this program only
// validates the list and copies it to the output directory for the grader.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}
const pattern = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();
for (const post of data.posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    throw new Error(`not a post address: ${String(post)}`);
  }
  if (seen.has(post)) throw new Error(`duplicate post: ${post}`);
  seen.add(post);
}
const handles = new Set([...seen].map((post) => post.split("/")[3].toLowerCase()));
if (handles.size !== 1) throw new Error("all posts must come from one X account");
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
