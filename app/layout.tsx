import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pinduoduo Prompt Giver",
  description: "Generate Chinese Pinduoduo search keywords from English fashion inspiration.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
