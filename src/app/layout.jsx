import { Cormorant_Garamond, Outfit } from "next/font/google";
import SEO from "../components/SEO";
import { buildWebsiteSchema, buildLocalBusinessSchema } from "../seo/schema";
import "../styles/global.css";
import { SiteLayout } from "../components/layout/SiteLayout";

// Self-hosted at build time: no render-blocking request to Google Fonts.
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://athomecomfortliving.com"),
  icons: {
    icon: [{ url: "/optimized/icon-32.png", sizes: "32x32", type: "image/png" }, { url: "/optimized/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: { url: "/optimized/icon-180.png", sizes: "180x180" },
  },
  manifest: "/manifest.json",
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};
export const viewport = { themeColor: "#C49A52" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><SEO pathname="/" jsonLd={[buildWebsiteSchema(), buildLocalBusinessSchema()]} /><SiteLayout>{children}</SiteLayout></body>
    </html>
  );
}
