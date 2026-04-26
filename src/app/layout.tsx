import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pagewise - The calm home for the things you think",
  description: "Pagewise is a quiet place to write, plan, and connect ideas — without the chrome and clutter of every other tool.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}