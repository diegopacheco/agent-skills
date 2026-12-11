import { Link } from "@tanstack/react-router";
import { accentOf } from "../accent";
import { layers, stacks, types } from "../source";

export function StackNav() {
  return (
    <nav className="stack-nav">
      <span className="nav-label">Skill</span>
      <Link to="/principles" className="nav-item" activeProps={{ className: "nav-item active" }}>
        <span className="dot" style={{ background: accentOf("principles") }} />
        principles, dos and don'ts
      </Link>
      <Link to="/rules" className="nav-item" activeProps={{ className: "nav-item active" }}>
        <span className="dot" />
        rules
      </Link>
      <span className="nav-label">Layers</span>
      {layers.map((l) => (
        <Link key={l.id} to="/layers/$layerId" params={{ layerId: l.id }} className="nav-item" activeProps={{ className: "nav-item active" }}>
          <span className="dot" style={{ background: accentOf(l.id) }} />
          {l.id}
        </Link>
      ))}
      <span className="nav-label">Types</span>
      {types.map((t) => (
        <Link key={t.id} to="/types/$typeId" params={{ typeId: t.id }} className="nav-item" activeProps={{ className: "nav-item active" }}>
          <span className="dot" style={{ background: accentOf(t.id) }} />
          {t.id}
        </Link>
      ))}
      <span className="nav-label">Stacks</span>
      {stacks.map((s) => (
        <Link key={s.id} to="/stacks/$stackId" params={{ stackId: s.id }} className="nav-item" activeProps={{ className: "nav-item active" }}>
          <span className="dot" style={{ background: accentOf(s.id) }} />
          {s.id}
        </Link>
      ))}
    </nav>
  );
}
