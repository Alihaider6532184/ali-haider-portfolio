import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Ali Haider — AI Engineer & Full-Stack AI Developer",
  description: site.description,
  keywords: ["Ali Haider AI Engineer", "Ali Haider Full Stack Developer", "AI Engineer Pakistan", "Python Developer", "RAG Engineer", "AI Automation Developer", "LLM Engineer"],
  openGraph: { title: "Ali Haider — AI Engineer", description: site.description, type: "website", siteName: "Ali Haider" },
  twitter: { card: "summary_large_image", title: "Ali Haider — AI Engineer", description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#090a0d", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
