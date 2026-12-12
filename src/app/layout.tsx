import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillWork — Micro-Quiz VINIX7",
  description: "Evaluasi kesiapan kompetensi sebelum masuk materi lanjutan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
