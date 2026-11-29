import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/lib/hooks/use-language";
import { Toast } from "@/components/ui/toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Krili — Rent what you need. Share what you own.",
  description:
    "Discover useful items around you and rent them directly from their owners. A warm, photography-led peer-to-peer rental marketplace.",
  openGraph: {
    title: "Krili — Rent what you need. Share what you own.",
    description:
      "Discover useful items around you and rent them directly from their owners.",
    siteName: "Krili",
    type: "website",
    images: ["/brand/krili-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${notoArabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-text-primary bg-background">
        <LocaleProvider>
          {children}
          <Toast />
        </LocaleProvider>
      </body>
    </html>
  );
}
