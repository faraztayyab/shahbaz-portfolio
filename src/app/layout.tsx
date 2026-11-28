import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shahbaz Tayyab | Full-Stack Developer",
  description:
    "Full-stack developer building web apps, SaaS products, and production systems.",
  openGraph: {
    title: "Shahbaz Tayyab | Full-Stack Developer",
    description:
      "Full-stack developer building web apps, SaaS products, and production systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full overflow-x-clip antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
