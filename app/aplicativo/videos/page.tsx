import type { Metadata } from "next";
import { AppShell } from "../app-shell";
import { VideoFeed } from "./video-feed";

export const metadata: Metadata = {
  title: "Vídeos de kvass | Cerveja de Pão",
  description: "Assista aos vídeos de kvass dentro do aplicativo.",
};

export default function VideosPage() {
  return <AppShell videoMode><VideoFeed /></AppShell>;
}
