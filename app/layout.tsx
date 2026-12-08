import type { Metadata } from "next";
import "./globals.css";
import Root from "../components/Root";

export const metadata: Metadata = {
  title: "Workhorse | Marketing Consultancy",
  description:
    "Strategic marketing consultancy helping independent brands sharpen their story, positioning, and growth.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU">
      <body>
        <Root>{children}</Root>
      </body>
    </html>
  );
}
