import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TODO List",
  description: "Simple TODO list application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
