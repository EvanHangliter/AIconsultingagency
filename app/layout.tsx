import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lone Star AI | Texas AI Agency for SMBs",
  description:
    "We audit your workflows, build your AI agents, and manage the systems — so Texas SMBs stop hiring for grunt work and start running on automation.",
  openGraph: {
    title: "Lone Star AI | Texas AI Agency for SMBs",
    description:
      "Stop hiring for grunt work. Build an AI workforce that doesn't sleep. Free AI Efficiency Audit for Texas SMBs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-ink-950">
      <body className="antialiased">{children}</body>
    </html>
  );
}
