import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quiz MEI 2027",
  description: "Prepare seu negócio para as mudanças de 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
