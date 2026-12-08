import type { Metadata } from "next";
import "./globals.css";
import Hud from "@/components/Hud";
import Gate from "@/components/Gate";
import MotionProvider from "@/components/MotionProvider";

export const metadata: Metadata = {
  title: "BEYOND THE CLASSROOM — Read. Explore. Choose Your Adventure. Learn English!",
  description:
    "A futuristic anime web-comic universe for Indonesian SMP and SMA students. Read illustrated English adventures, unlock vocabulary, make story choices, and level up.",
  keywords: [
    "web comic",
    "English learning",
    "SMP",
    "SMA",
    "Kurikulum Merdeka",
    "anime",
    "interactive story",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,400;0,500;0,600;0,700;1,500&family=IBM+Plex+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ink text-paper">
        <Hud />
        <MotionProvider>
          <main className="lg:pl-[78px] pb-24 lg:pb-0">{children}</main>
        </MotionProvider>
        <Gate />
      </body>
    </html>
  );
}
