import type { Metadata } from "next";
import { GuidesExplorer } from "../components/guides-explorer";

export const metadata: Metadata = { title: "Guias favoritos | Diquinho" };

export default function FavoriteGuidesPage() {
  return <GuidesExplorer onlyFavorites />;
}
