import type { Committee } from "./types";

export const committees: Committee[] = [
  { id: "house-energy-commerce", name: "House Energy and Commerce Committee", chamber: "House" },
  { id: "senate-commerce", name: "Senate Commerce, Science, and Transportation Committee", chamber: "Senate" },
  { id: "house-financial-services", name: "House Financial Services Committee", chamber: "House" },
  { id: "senate-finance", name: "Senate Finance Committee", chamber: "Senate" },
  { id: "house-judiciary", name: "House Judiciary Committee", chamber: "House" },
  { id: "senate-help", name: "Senate Health, Education, Labor, and Pensions Committee", chamber: "Senate" },
  { id: "house-transportation", name: "House Transportation and Infrastructure Committee", chamber: "House" },
  { id: "senate-homeland", name: "Senate Homeland Security and Governmental Affairs Committee", chamber: "Senate" },
  { id: "house-ways-means", name: "House Ways and Means Committee", chamber: "House" },
  { id: "house-agriculture", name: "House Agriculture Committee", chamber: "House" },
  { id: "senate-judiciary", name: "Senate Judiciary Committee", chamber: "Senate" },
  { id: "house-homeland", name: "House Homeland Security Committee", chamber: "House" },
];

export function getCommittee(id: string): Committee | undefined {
  return committees.find((c) => c.id === id);
}
