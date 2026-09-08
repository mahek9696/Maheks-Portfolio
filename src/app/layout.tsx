import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Your Name — QA Engineer / SDET",
  description: "A QA engineering portfolio focused on resilient products, thoughtful automation, and release confidence.",
  metadataBase: new URL("https://your-domain.example"),
  openGraph: {
    title: "Your Name — QA Engineer / SDET",
    description: "Building reliable software through automation, intelligent testing, and engineering.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name — QA Engineer / SDET",
    description: "Building reliable software through automation, intelligent testing, and engineering.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
