import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const root = new URL("../../../../", import.meta.url);
const skill = readFileSync(new URL("SKILL.md", root), "utf8");
const links = [...skill.matchAll(/\]\(((?:layers|types|stacks)\/[a-z0-9-]+\.md|principles\.md)\)/g)].map((m) => m[1] ?? "");

describe("SKILL.md links", () => {
  test("every layer, type and stack file SKILL.md points to exists so the agent never loads a missing file", () => {
    const missing = links.filter((l) => !existsSync(new URL(l, root)));
    expect(missing).toEqual([]);
  });

  test("SKILL.md links 4 layers, 11 types and 11 stacks so no file is unreachable", () => {
    const count = (dir: string) => new Set(links.filter((l) => l.startsWith(dir))).size;
    expect([count("layers/"), count("types/"), count("stacks/")]).toEqual([4, 11, 11]);
  });
});
