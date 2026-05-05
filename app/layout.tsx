import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trustified — Is your supplement safe?",
  description: "India's largest independent supplement testing database. Every product blind-tested against FSSAI limits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
