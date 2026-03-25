// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UnitMate — Convert Anything, Instantly",
  description: "UnitMate is a powerful unit and currency converter supporting length, weight, volume, temperature, speed, time, area, digital data, energy, pressure, and 50+ real-time currencies.",
  keywords: ["unit converter", "currency converter", "length converter", "temperature converter", "real-time exchange rates"],
  openGraph: {
    title: "UnitMate — Convert Anything, Instantly",
    description: "Powerful unit and currency converter with real-time exchange rates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="mesh-bg min-h-screen">
        {children}
      </body>
    </html>
  );
}
