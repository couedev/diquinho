import type { Metadata } from "next";
import { GuidesExplorer } from "../components/guides-explorer";

export const metadata: Metadata = { title: "Guias visuais | Diquinho" };

export default function GuidesPage() {
  return <GuidesExplorer />;
}
