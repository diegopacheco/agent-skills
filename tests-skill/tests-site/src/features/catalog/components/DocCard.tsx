import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { accentOf } from "../accent";
import type { Stack } from "../types";

type DocCardProps = { readonly doc: Stack; readonly note: string };

function DocLink({ doc, children }: { readonly doc: Stack; readonly children: ReactNode }) {
  const style = { "--accent": accentOf(doc.id) };
  switch (doc.kind) {
    case "layer":
      return (
        <Link to="/layers/$layerId" params={{ layerId: doc.id }} className="card" style={style}>
          {children}
        </Link>
      );
    case "type":
      return (
        <Link to="/types/$typeId" params={{ typeId: doc.id }} className="card" style={style}>
          {children}
        </Link>
      );
    case "principles":
      return (
        <Link to="/principles" className="card" style={style}>
          {children}
        </Link>
      );
    case "stack":
      return (
        <Link to="/stacks/$stackId" params={{ stackId: doc.id }} className="card" style={style}>
          {children}
        </Link>
      );
    case "skill":
      return (
        <Link to="/rules" className="card" style={style}>
          {children}
        </Link>
      );
    default: {
      const unreachable: never = doc.kind;
      return unreachable;
    }
  }
}

export function DocCard({ doc, note }: DocCardProps) {
  const sections = doc.sections.filter((s) => s.level === 2 && s.id !== "bad-vs-good");
  return (
    <DocLink doc={doc}>
      <div className="card-head">
        <div>
          <h2>{doc.id}</h2>
          <span className="muted">
            {doc.title}, {note}
          </span>
        </div>
      </div>
      <ul className="tools">
        {sections.map((s) => (
          <li key={s.id}>{s.title}</li>
        ))}
      </ul>
      <div className="card-foot">
        <span>{doc.samples} bad vs good samples</span>
        <span>{doc.lines} lines</span>
      </div>
    </DocLink>
  );
}
