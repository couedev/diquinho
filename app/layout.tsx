import type { Metadata, Viewport } from "next";
import { PwaRegistration } from "./components/pwa-registration";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quiz MEI 2027",
  description: "Prepare seu negócio para as mudanças de 2027.",
  applicationName: "Diquinho",
  appleWebApp: {
    capable: true,
    title: "Diquinho",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      {
        url: "/icon/icon-diquinho-192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/icon/icon-diquinho-192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8fcf5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <PwaRegistration />
      </body>
    </html>
  );
}
