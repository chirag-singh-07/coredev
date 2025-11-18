import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CoreDev - Premium Web & Mobile Development Agency",
  description:
    "Building powerful digital experiences. Custom websites, mobile apps, and digital products for businesses that want to stand out.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/logo-icon.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logo-icon.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "logo-icon.png",
        type: "image/png",
      },
    ],
    apple: "/logo-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
