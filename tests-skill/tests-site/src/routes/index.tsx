import { createFileRoute } from "@tanstack/react-router";
import { DocCard } from "../features/catalog/components/DocCard";
import { StackCard } from "../features/catalog/components/StackCard";
import { layers, principles, stacks, types } from "../features/catalog/source";
import { SearchResults } from "../features/search/components/SearchResults";

export const Route = createFileRoute("/")({
  validateSearch: (raw: Record<string, unknown>): { q?: string } => (typeof raw.q === "string" && raw.q !== "" ? { q: raw.q } : {}),
  component: CatalogPage,
});

function CatalogPage() {
  const { q } = Route.useSearch();
  if (q && q.trim() !== "") return <SearchResults query={q} />;
  return (
    <section className="catalog">
      <div className="hero">
        <h1>Test the logic, not the language</h1>
        <p>
          {principles.samples} principles, dos and don'ts with bad vs good tests, {layers.length} layers, {types.length} test types and {stacks.length} stacks.
          Read them rendered, read the raw markdown, or search across all of them.
        </p>
      </div>
      <div className="grid">
        <DocCard doc={principles} note="read first" />
      </div>
      <div className="hero">
        <h1>Layers</h1>
        <p>Where the code under test lives: frontend, backend, devops or data.</p>
      </div>
      <div className="grid">
        {layers.map((l) => (
          <DocCard key={l.id} doc={l} note="loaded with any stack" />
        ))}
      </div>
      <div className="hero">
        <h1>Test types</h1>
        <p>The question a test answers, from a unit rule to a dependency going down.</p>
      </div>
      <div className="grid">
        {types.map((t) => (
          <DocCard key={t.id} doc={t} note="loaded with any stack" />
        ))}
      </div>
      <div className="hero">
        <h1>Stacks</h1>
        <p>The test tools, coverage and complexity tools and bad vs good tests for each language.</p>
      </div>
      <div className="grid">
        {stacks.map((s) => (
          <StackCard key={s.id} stack={s} />
        ))}
      </div>
    </section>
  );
}
