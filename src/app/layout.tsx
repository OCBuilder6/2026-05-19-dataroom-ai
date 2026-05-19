import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DataRoom AI — Fundraising Data Room, Ready in Hours",
  description:
    "AI-powered data room assistant for startup founders. Instantly audit your documents, identify gaps, and build an investor-ready data room for your Series A, B, or beyond.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
