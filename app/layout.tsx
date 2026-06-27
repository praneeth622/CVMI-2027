import type { Metadata, Viewport } from "next";
import { Roboto_Flex } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { conference } from "@/content/conference";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(conference.url),
  title: {
    default: `${conference.shortName} — ${conference.fullName}`,
    template: `%s | ${conference.shortName}`,
  },
  description: conference.description,
  keywords: [
    "CVMI 2027",
    "Computer Vision",
    "Machine Intelligence",
    "IEEE Conference",
    "IIITDM Kancheepuram",
    "Artificial Intelligence",
    "Deep Learning",
  ],
  openGraph: {
    title: `${conference.shortName} — ${conference.fullName}`,
    description: conference.description,
    url: conference.url,
    siteName: conference.shortName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${conference.shortName} — ${conference.fullName}`,
    description: conference.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#8a0225",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${robotoFlex.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster richColors position="top-center" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
