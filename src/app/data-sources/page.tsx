import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Data sources",
  description: "Where The Policy Bureau's data comes from.",
  alternates: { canonical: "/data-sources" },
};

export default function DataSourcesPage() {
  return (
    <ComingSoon
      title="A data sources page is coming in a later stage"
      description="Stage 1 runs entirely on local sample data. A page describing live data sources will be built once the site connects to official feeds."
    />
  );
}
