import { Link } from "@tanstack/react-router";
import { accentOf } from "../accent";
import type { Stack } from "../types";

type LayerCardProps = { readonly layer: Stack };

export function LayerCard({ layer }: LayerCardProps) {
  const rules = layer.sections.filter((s) => s.level === 2 && s.id !== "bad-vs-good");
  return (
    <Link to="/layers/$layerId" params={{ layerId: layer.id }} className="card" style={{ "--accent": accentOf(layer.id) }}>
      <div className="card-head">
        <div>
          <h2>{layer.id}</h2>
          <span className="muted">{layer.title}, loaded with any stack</span>
        </div>
      </div>
      <ul className="tools">
        {rules.map((s) => (
          <li key={s.id}>{s.title}</li>
        ))}
      </ul>
      <div className="card-foot">
        <span>{layer.samples} bad vs good samples</span>
        <span>{layer.lines} lines</span>
      </div>
    </Link>
  );
}
