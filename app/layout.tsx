import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CMS Landing Page",
  description: "A modern landing page built with Next.js ",
  generator: "Next.js",
  icons: {
    icon: [
      {
        url: "/circles.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/circles.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/circles.png",
        type: "image/png",
      },
    ],
    apple: "/circles.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <div className="max-w-[1400px] mx-auto px-6">{children}</div>
        <Toaster position="top-center" richColors />
        <Analytics />
      </body>
    </html>
  );
}
