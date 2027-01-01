import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Figtree } from "next/font/google";
import Nav from "./components/Nav";
import { contactItems, findContact, profileMeta } from "./data/about";
import { siteUrl } from "./helpers/siteUrl";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-figtree",
});

const siteName = profileMeta.fullName;
const siteTitle = `${siteName} — Software Engineer | ${profileMeta.domain}`;
const siteDescription =
  "Charles Nathaniel Togle is a Software Engineer at Parallel Distribution (Makati City, PH) open to select freelance and consulting. Proven production impact: ~90% lower video-search cost on AWS, 44% Node.js heap reclaimed, 460K+ CRM records migrated, and 5 FTEs automated.";

const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Charles Nathaniel Togle — Software Engineer (6digits.dev)",
};

const email = findContact("EMAIL")?.href;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0e11" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(() => {
  try {
    const stored = localStorage.getItem("theme");
    const theme = stored === "dark" || stored === "light"
      ? stored
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    if (
      window.location.pathname === "/" &&
      !window.location.hash &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      root.dataset.heroAnim = "pending";
    }
  } catch {}
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: profileMeta.domain,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "technology",
  keywords: [
    "Charles Nathaniel Togle",
    "Charles Togle",
    "6digits.dev",
    "Software Engineer",
    "Full-Stack Engineer",
    "Parallel Distribution",
    "Next.js Engineer",
    "PostgreSQL",
    "Supabase",
    "AWS",
    "Node.js",
    "Makati City",
    "Philippines",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/profile-favicon-photo.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: `${siteName} · ${profileMeta.domain}`,
    locale: "en_US",
    type: "profile",
    firstName: "Charles Nathaniel",
    lastName: "Togle",
    username: "CharlesTogle",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteName,
      alternateName: [profileMeta.shortName, profileMeta.domain],
      jobTitle: profileMeta.currentTitle,
      worksFor: {
        "@type": "Organization",
        name: profileMeta.currentCompany,
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Makati",
      },
      knowsAbout: [
        "Full-Stack Software Engineering",
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "PostgreSQL",
        "Supabase",
        "AWS",
        "Video Search and AI Systems",
        "System Reliability",
      ],
      description: siteDescription,
      url: siteUrl,
      image: `${siteUrl}/profile.png`,
      email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Makati City",
        addressRegion: "Metro Manila",
        addressCountry: "PH",
      },
      sameAs: contactItems
        .map((item) => item.href)
        .filter((href): href is string => href?.startsWith("https://") ?? false),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${profileMeta.domain} — ${siteName}`,
      description: siteDescription,
      author: { "@id": `${siteUrl}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: siteTitle,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
      dateModified: "2026-12-30",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Nav />
        <main id="main-content">{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
