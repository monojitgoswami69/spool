import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spool — Autonomous Infrastructure Control Plane & Self-Healing DevOps Agent",
  description: "Spool is an open-source Go CLI and local web control plane that turns any repository into a running, health-verified container stack with a bounded AI healer and conversational agent.",
  icons: {
    icon: "/favicon.svg",
    apple: "/spool-logo.svg",
  },
  openGraph: {
    title: "Spool: Turn Any Repo into a Verified Running Docker Stack",
    description: "Scan, infer infrastructure, generate multi-stage Dockerfiles, allocate ports, heal build and runtime failures, and manage everything via CLI, TUI, or web console. Open source, MIT.",
    url: "https://github.com/monojitgoswami69/spool",
    siteName: "Spool",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Spool: Autonomous Infrastructure Control Plane & Self-Healing DevOps Agent",
    description: "One command from Git URL or local path to a verified, running local container stack.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800;12..96,900&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Plus+Jakarta+Sans:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
