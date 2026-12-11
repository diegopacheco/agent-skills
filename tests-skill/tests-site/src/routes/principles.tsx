import { createFileRoute } from "@tanstack/react-router";
import { DocPage, parseView } from "../features/catalog/components/DocPage";
import { principles } from "../features/catalog/source";

export const Route = createFileRoute("/principles")({
  validateSearch: parseView,
  component: PrinciplesPage,
});

function PrinciplesPage() {
  const view = Route.useSearch().view ?? "rendered";
  return <DocPage stack={principles} view={view} from="/principles" />;
}
