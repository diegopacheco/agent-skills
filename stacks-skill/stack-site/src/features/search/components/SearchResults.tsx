import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { accentOf } from "../../catalog/accent";
import { layers, stacks } from "../../catalog/source";
import { type Hit, search, terms } from "../search";
import { Highlight } from "./Highlight";

const LIMIT = 60;

type SearchResultsProps = { readonly query: string };

type HitLinkProps = { readonly hit: Hit; readonly children: ReactNode };

function HitLink({ hit, children }: HitLinkProps) {
  const style = { "--accent": accentOf(hit.stackId) };
  if (hit.kind === "layer") {
    return (
      <Link to="/layers/$layerId" params={{ layerId: hit.stackId }} hash={hit.sectionId} className="hit" style={style}>
        {children}
      </Link>
    );
  }
  return (
    <Link to="/stacks/$stackId" params={{ stackId: hit.stackId }} hash={hit.sectionId} className="hit" style={style}>
      {children}
    </Link>
  );
}

export function SearchResults({ query }: SearchResultsProps) {
  const docs = [...stacks, ...layers];
  const hits = search(docs, query);
  const wanted = terms(query);
  const perStack = docs.map((s) => ({ id: s.id, count: hits.filter((h) => h.stackId === s.id).length })).filter((s) => s.count > 0);
  return (
    <section className="results">
      <div className="results-head">
        <h2>
          {hits.length} {hits.length === 1 ? "match" : "matches"} for <q>{query}</q>
        </h2>
        <div className="chips">
          {perStack.map((s) => (
            <span key={s.id} className="chip" style={{ "--accent": accentOf(s.id) }}>
              {s.id} {s.count}
            </span>
          ))}
        </div>
      </div>
      {hits.length === 0 && <p className="muted">Nothing found. Try a stack name, a tool or a rule such as logging, http client or immutability.</p>}
      {hits.slice(0, LIMIT).map((hit) => (
        <HitLink key={`${hit.stackId}-${hit.sectionId}`} hit={hit}>
          <div className="hit-head">
            <span className="chip">{hit.kind === "layer" ? `${hit.stackId} layer` : hit.stackId}</span>
            <strong>
              <Highlight text={hit.sectionTitle} terms={wanted} />
            </strong>
          </div>
          <p>
            <Highlight text={hit.snippet} terms={wanted} />
          </p>
        </HitLink>
      ))}
    </section>
  );
}
