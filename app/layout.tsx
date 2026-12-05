import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "GreySlate Architecture + Interiors", template: "%s | GreySlate Architecture + Interiors" },
  description: "GreySlate works across architecture, interiors, and master planning.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <html lang="en"><body>{children}</body></html>;
}
