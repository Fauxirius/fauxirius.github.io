import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://workshops.deepak-y.com"),
  title: {
    default: "Engineering Workshop Studio by Deepak Yadav",
    template: "%s | Engineering Workshop Studio",
  },
  description: "Open-source, provider-flexible workshops for enterprise teams learning safe and repeatable agentic engineering practices.",
  applicationName: "Engineering Workshop Studio",
  authors: [{ name: "Deepak Yadav", url: "https://deepak-y.com" }],
  keywords: ["agentic engineering", "coding agents", "code modernization", "enterprise AI workshops", "Codex", "Claude Code", "Gemini", "GitHub Copilot"],
  openGraph: {
    type: "website",
    title: "Engineering Workshop Studio by Deepak Yadav",
    description: "One engineering method. Four coding-agent paths.",
    images: [{ url: "/og.png", width: 1732, height: 910, alt: "Engineering Workshop Studio by Deepak Yadav" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Workshop Studio by Deepak Yadav",
    description: "One engineering method. Four coding-agent paths.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2f0e9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
