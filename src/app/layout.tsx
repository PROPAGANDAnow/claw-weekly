import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claw Weekly — Agent Skills & Patterns",
  description: "A curated newsletter about AI agent skills, patterns, and development strategies.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
