import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRAND Platform",
  description: "Multi-tenant e-commerce analytics and AI copilot platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full min-h-screen w-full bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
