import type { Metadata } from "next";
import "@sun-typeface/suit/fonts/variable/woff2/SUIT-Variable.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "칠성몰",
  description: "칠성몰 프로젝트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
