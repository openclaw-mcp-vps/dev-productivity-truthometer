import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Productivity Truthometer — Anonymous Reality Tracker",
  description: "Anonymous time tracking that shows actual vs reported productivity for dev teams. Built for engineering managers and CTOs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9565812e-bccf-4167-badf-f1269c09ff6a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
