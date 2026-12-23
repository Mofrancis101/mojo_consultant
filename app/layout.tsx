import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { site } from "@/site.config";
import "./globals.css";

const gabarito = Gabarito({ variable: "--font-gabarito", subsets: ["latin"], weight: ["600", "700", "800"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

/** Your public address once the site is live, e.g. https://mosesfrancis.com (set SITE_URL on your host). */
const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const title = `${site.name}: websites, shops and apps for small businesses`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.description,
  openGraph: { title, description: site.description, type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#a9cdf5" },
    { media: "(prefers-color-scheme: dark)", color: "#14264a" },
  ],
};

/** Applies the saved light or dark choice before the first paint, so it never flashes. */
const lookScript = `try{var l=localStorage.getItem('look');if(l==='light'||l==='dark')document.documentElement.dataset.look=l}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-color={site.color}
      className={`${gabarito.variable} ${figtree.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: lookScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
