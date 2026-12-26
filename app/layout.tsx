import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yun Waddy Oo",
  description: "The professional portfolio of Yun Waddy Oo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
