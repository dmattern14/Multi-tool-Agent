import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Travel Points AI Agent",
  description: "Multi-tool ReAct agent for travel points and miles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
