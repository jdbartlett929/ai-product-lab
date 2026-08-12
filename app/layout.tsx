import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Signalworks | AI Product Lab", template: "%s | Signalworks" },
  description: "Fifteen interactive product prototypes exploring applied AI, agents, computer vision, audio, and useful consumer software.",
  authors: [{ name: "Julian Bartlett" }],
  applicationName: "Signalworks AI Product Lab",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
