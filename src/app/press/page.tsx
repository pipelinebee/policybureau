import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Press",
  description: "Press resources for The Policy Bureau.",
  alternates: { canonical: "/press" },
};

export default function PressPage() {
  return (
    <ComingSoon
      title="Press resources are coming in a later stage"
      description="Press materials and contact information will be added in a future stage."
    />
  );
}
