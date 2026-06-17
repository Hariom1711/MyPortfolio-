import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hariom Ojha | Full Stack Developer & AI Systems Architect",
  description: "Portfolio of Hariom Ojha, a high-performance Full Stack Developer and AI Systems Architect specializing in Next.js, AI integrations, and scalable SaaS solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#030306]">
        {children}
      </body>
    </html>
  );
}
