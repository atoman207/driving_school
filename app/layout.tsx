import type { Metadata, Viewport } from "next";
import "./globals.css";

/**
 * Absolute base for OG/Twitter image URLs. Vercel injects the deployment host,
 * so previews and production each resolve their own assets instead of pointing
 * at a domain that does not serve this build. Override with NEXT_PUBLIC_SITE_URL
 * once the real domain is attached.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "鳥取県東部自動車学校｜ほめてのばす。鳥取市松並町の自動車学校",
    template: "%s｜鳥取県東部自動車学校",
  },
  description:
    "鳥取市松並町の自動車学校。普通自動車（AT/MT）、準中型車、中型車、大型特殊車に対応。無料スクールバスで通学しやすく、学生プランも豊富。自分のペースで免許取得を応援します。",
  keywords: [
    "鳥取 自動車学校",
    "鳥取市 教習所",
    "東部自動車学校",
    "普通免許",
    "準中型免許",
    "中型免許",
    "大型特殊免許",
    "合宿免許 鳥取",
  ],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "鳥取県東部自動車学校",
    title: "鳥取県東部自動車学校｜ほめてのばす。",
    description:
      "自分のペースで免許取得を応援します。鳥取市松並町、無料スクールバス運行中。",
    images: ["/images/hero_riyu_pc.jpg"],
  },
  icons: { icon: "/images/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#00a0bb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        {/* Marks that JS is available, before first paint, so scroll-reveal can
            safely start elements hidden. No JS => content renders as-is. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Japanese faces are served with unicode-range splitting, so only the
            glyphs actually used are downloaded. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&family=Jura:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded-full focus:bg-teal-700 focus:px-6 focus:py-3 focus:text-white"
        >
          本文へスキップ
        </a>
        {children}
      </body>
    </html>
  );
}
