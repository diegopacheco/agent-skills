import { buildCatalog, toStack } from "./catalog";

const stackFiles = import.meta.glob<string>("../../../../stacks/*.md", { query: "?raw", import: "default", eager: true });
const layerFiles = import.meta.glob<string>("../../../../layers/*.md", { query: "?raw", import: "default", eager: true });
const typeFiles = import.meta.glob<string>("../../../../types/*.md", { query: "?raw", import: "default", eager: true });
const skillFiles = import.meta.glob<string>("../../../../SKILL.md", { query: "?raw", import: "default", eager: true });
const principleFiles = import.meta.glob<string>("../../../../principles.md", { query: "?raw", import: "default", eager: true });

export const stacks = buildCatalog(stackFiles);

export const layers = buildCatalog(layerFiles, "layer");

export const types = buildCatalog(typeFiles, "type");

export const skill = toStack("skill", Object.values(skillFiles)[0] ?? "", "skill");

export const principles = toStack("principles", Object.values(principleFiles)[0] ?? "", "principles");

export function findStack(id: string) {
  return stacks.find((s) => s.id === id);
}

export function findLayer(id: string) {
  return layers.find((l) => l.id === id);
}

export function findType(id: string) {
  return types.find((t) => t.id === id);
}
