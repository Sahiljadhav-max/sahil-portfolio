import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Sahil Jadhav | Data Analyst & GenAI Builder";
const description =
  "Personal portfolio of Sahil Jadhav, showcasing projects in data analytics, generative AI, and intelligent automation.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: siteName }],
  ...(siteUrl ? {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: siteUrl },
  } : {}),
  openGraph: {
    title,
    description,
    siteName,
    type: "website",
    locale: "en_IN",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}