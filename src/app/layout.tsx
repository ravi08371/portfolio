import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono, Tektur } from "next/font/google";
import { Assistant } from "@/components/Assistant";
import { Dock } from "@/components/Dock";
import { EasterEggs } from "@/components/EasterEggs";
import { StatusBar } from "@/components/StatusBar";
import { profile } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["600", "700"] });
const tektur = Tektur({ variable: "--font-tektur", subsets: ["latin"], weight: ["700", "800", "900"] });

const description =
  "Ravi Singh: full stack developer in Bengaluru building production apps with Next.js, React, Node.js and AI/LLM (RAG, LangChain). Servoraa, Plenora AI, Flyden, Clippet.ai, 4R Recycle.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${profile.name} · Full Stack Developer`,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: ["Ravi Singh", "Full Stack Developer", "Next.js", "React", "Node.js", "AI", "RAG", "LangChain", "Bengaluru"],
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    title: `${profile.name} · Full Stack Developer`,
    description,
    type: "website",
    images: [{ url: "/ravi.jpg", width: 960, height: 1280, alt: profile.name }],
  },
  twitter: { card: "summary", title: `${profile.name} · Full Stack Developer`, description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} ${tektur.variable} antialiased`}
    >
      <body className="min-h-dvh overflow-x-clip font-sans">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <StatusBar />
        <main id="main">{children}</main>
        <footer className="px-5 pt-10 pb-36 text-center font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase sm:pb-32">
          Still scrolling? <span className="whitespace-nowrap text-ink">git commit -m &quot;respect&quot;</span>
          <span className="mt-3 block text-[10px] tracking-[0.25em] text-zinc-400 normal-case">built with Next.js &amp; too much chai · psst, try ↑↑↓↓←→←→BA</span>
        </footer>
        <Dock />
        <Assistant />
        <EasterEggs />
      </body>
    </html>
  );
}
