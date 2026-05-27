import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThumbnailCTR – Predict YouTube Thumbnail Performance",
  description: "AI-powered thumbnail analysis that predicts click-through rates before you upload. Get instant CTR predictions and improvement suggestions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bf47c84f-5eaf-47c9-9c07-f2e0da037230"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
