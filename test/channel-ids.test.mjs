import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { assignIds } from "../scripts/channel-ids.mjs";

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf-8");

test("ids are the same on every run, clean and unique", () => {
  const list = [
    { id: "built-in", name: "Built In", url: "http://a/0" },
    { name: "Al Jazeera (1080p) [Not 24/7]", url: "http://a/1" },
    { name: "Al Jazeera (720p)", url: "http://a/2" },
    { name: "Built In", url: "http://a/3" },
    { name: "الجزيرة", url: "http://a/4" },
  ];
  const ids = assignIds(list).map((c) => c.id);
  assert.deepEqual(ids.slice(0, 3), ["built-in", "al-jazeera", "al-jazeera-720p"]);
  assert.equal(new Set(ids).size, list.length);
  assert.deepEqual(assignIds(list).map((c) => c.id), ids);
});

test("popular channels exist in the snapshot", () => {
  const popular = [...read("src/data/popular-channels.ts").matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
  const live = new Set(JSON.parse(read("public/channels-snapshot.json")).channels.map((c) => c.id));
  const missing = popular.filter((id) => !live.has(id));
  // Channels come and go upstream, so only a large loss (a broken sync or id scheme) should fail.
  assert.ok(missing.length < popular.length / 4, `missing: ${missing.join(", ")}`);
});
