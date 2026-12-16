import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EarnHub Pakistan — Rewards for Real Tasks",
  description: "Discover sponsored campaigns, surveys and useful tasks on EarnHub Pakistan. A transparent rewards platform built for Pakistan.",
  metadataBase: new URL("https://earnhub-pakistan.vercel.app"),
  openGraph: {
    title: "EarnHub Pakistan",
    description: "A transparent rewards platform for Pakistan.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
