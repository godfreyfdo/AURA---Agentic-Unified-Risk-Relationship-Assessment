import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURA - Agentic Unified Risk & Relationship Assessment | Poonawalla Fincorp",
  description: "AURA by Poonawalla Fincorp: Get your loan approved in 8 minutes through an AI-powered video session. Six parallel AI agents analyze your voice, face, and documents in real-time to generate a Behavioral Trust Score.",
  keywords: "AURA, Poonawalla Fincorp, AI Loan, Behavioral Trust Score, Digital KYC, Video Verification",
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
      </head>
      <body style={{ minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  );
}
