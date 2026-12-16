import type { Metadata } from "next";
import "./globals.css";
import "./distinct.css";
import "./distinct-2.css";
import "./distinct-3.css";
import "./distinct-4.css";
import "./independent.css";

export const metadata: Metadata = {
  title: { default: "Signalworks | AI Product Lab", template: "%s | Signalworks" },
  description: "Fifteen interactive product prototypes exploring applied AI, agents, computer vision, audio, and useful consumer software.",
  authors: [{ name: "Julian Bartlett" }],
  applicationName: "Signalworks AI Product Lab",
  icons: { icon: `${process.env.NEXT_PUBLIC_LAB_BASE ?? ""}/lab-icon.svg` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
