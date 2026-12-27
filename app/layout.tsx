import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Tourify Chikmagalur | Meet JARVIS AI", description: "Your smart travel companion to explore Chikmagalur." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
