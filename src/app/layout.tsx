import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
