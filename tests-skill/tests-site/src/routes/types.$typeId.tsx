import { createFileRoute, notFound } from "@tanstack/react-router";
import { DocPage, parseView } from "../features/catalog/components/DocPage";
import { findType } from "../features/catalog/source";

export const Route = createFileRoute("/types/$typeId")({
  validateSearch: parseView,
  loader: ({ params }) => {
    const type = findType(params.typeId);
    if (!type) throw notFound();
    return type;
  },
  component: TypePage,
});

function TypePage() {
  const type = Route.useLoaderData();
  const view = Route.useSearch().view ?? "rendered";
  return <DocPage stack={type} view={view} from="/types/$typeId" />;
}
