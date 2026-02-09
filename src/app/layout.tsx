import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PostPilot - Profesjonalne posty na social media",
  description: "AI-generowane pomysły na posty dla Twojego biznesu. Dopasowane do branży, lokalizacji i grupy docelowej.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="min-h-screen bg-zinc-50">
        {children}
      </body>
    </html>
  );
}
