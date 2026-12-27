import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tourify Chikmagalur | Discover the Western Ghats",
  description:
    "Plan memorable trips to Chikmagalur with Tourify. Explore coffee estates, waterfalls, mountain views and local experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
