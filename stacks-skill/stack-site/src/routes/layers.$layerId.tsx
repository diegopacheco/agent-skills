import { createFileRoute, notFound } from "@tanstack/react-router";
import { DocPage, parseView } from "../features/catalog/components/DocPage";
import { findLayer } from "../features/catalog/source";

export const Route = createFileRoute("/layers/$layerId")({
  validateSearch: parseView,
  loader: ({ params }) => {
    const layer = findLayer(params.layerId);
    if (!layer) throw notFound();
    return layer;
  },
  component: LayerPage,
});

function LayerPage() {
  const layer = Route.useLoaderData();
  const view = Route.useSearch().view ?? "rendered";
  return <DocPage stack={layer} view={view} from="/layers/$layerId" />;
}
