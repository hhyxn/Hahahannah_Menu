import type { Metadata } from "next";
import { Chewy, Fredoka } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const title = Chewy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-title",
});
const body = Fredoka({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Hanannana | Menu",
  description: "The menu at Hanannana",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${title.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
