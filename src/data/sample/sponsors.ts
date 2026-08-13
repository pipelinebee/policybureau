import type { Sponsor } from "./types";

export const sponsors: Sponsor[] = [
  { id: "sponsor-castillo", name: "Dana Castillo", role: "Representative", chamber: "House", state: "NM" },
  { id: "sponsor-harmon", name: "Elliot Harmon", role: "Representative", chamber: "House", state: "OH" },
  { id: "sponsor-nakamura", name: "Grace Nakamura", role: "Senator", chamber: "Senate", state: "WA" },
  { id: "sponsor-obuya", name: "Peter Obuya", role: "Senator", chamber: "Senate", state: "GA" },
  { id: "sponsor-fenwick", name: "Louise Fenwick", role: "Representative", chamber: "House", state: "PA" },
  { id: "sponsor-delgado", name: "Marco Delgado", role: "Representative", chamber: "House", state: "TX" },
  { id: "sponsor-whitfield", name: "Renee Whitfield", role: "Senator", chamber: "Senate", state: "MI" },
  { id: "sponsor-hollis", name: "Tobias Hollis", role: "Representative", chamber: "House", state: "CO" },
  { id: "sponsor-park", name: "Susan Park", role: "Senator", chamber: "Senate", state: "VA" },
  { id: "sponsor-abara", name: "Chidi Abara", role: "Representative", chamber: "House", state: "IL" },
];

export function getSponsor(id: string): Sponsor | undefined {
  return sponsors.find((s) => s.id === id);
}
