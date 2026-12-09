import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { Navigation } from "@/components/navigation/Navigation";
import { Footer } from "@/components/navigation/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { RouteTransition } from "@/components/animations/RouteTransition";
import { MagneticButtons } from "@/components/animations/MagneticButtons";

const anton = localFont({
  src: "../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-anton",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff2",
      weight: "600",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.title,
    template: `%s — ${siteConfig.brand.name}`,
  },
  description: siteConfig.seo.description,
  keywords: [
    "Abd El Ghafour",
    "Abd El Ghafour Frikech",
    "personal fitness coach",
    "fitness coach Kenitra",
    "strength training",
    "private coaching",
    "discipline",
    "performance",
  ],
  authors: [{ name: siteConfig.brand.fullName }],
  creator: siteConfig.brand.fullName,
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon",
  },
  category: "fitness",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${manrope.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-ink antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('ag_preloader_seen')){document.documentElement.dataset.preloaderSeen='1'}}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`[data-preloader-overlay]{display:none !important;}`}</style>
        </noscript>
        <SmoothScrollProvider>
          <CustomCursor />
          <MagneticButtons />
          <Navigation />
          <RouteTransition>
            <div id="page-root">{children}</div>
          </RouteTransition>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
