const ACCENTS: Readonly<Record<string, string>> = {
  java: "#e76f00",
  scala: "#dc322f",
  kotlin: "#7f52ff",
  ts: "#3178c6",
  nodejs: "#3c873a",
  rust: "#b7410e",
  go: "#00add8",
  python: "#3776ab",
  c: "#5c6bc0",
  cpp: "#00599c",
  swift: "#f05138",
  blood: "#dc1f3a",
  backend: "#0f766e",
  frontend: "#db2777",
  devops: "#ca8a04",
  data: "#0891b2",
  principles: "#16a34a",
};

export function accentOf(id: string): string {
  return ACCENTS[id] ?? "#475569";
}
