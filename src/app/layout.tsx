import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import { SettingsProvider, SETTINGS_BOOT_SCRIPT } from "@/lib/settings";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const TAGLINE = "A world of golden light, and the shadow that pays for it.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ENUK – Tales of Luna · Methrill Monthly, Issue #01",
    template: "%s · ENUK – Tales of Luna",
  },
  description: `${TAGLINE} A single-player HD-2D fantasy RPG: seven heroes, three rings of a living world, and a secret turning beneath it all.`,
  applicationName: "ENUK – Tales of Luna",
  openGraph: {
    type: "website",
    siteName: "ENUK – Tales of Luna",
    title: "ENUK – Tales of Luna",
    description: TAGLINE,
    images: [{ url: "/assets/og/default.jpg", width: 1200, height: 630, alt: "ENUK – Tales of Luna key art" }],
  },
  twitter: { card: "summary_large_image", images: ["/assets/og/default.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#1f2a44",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-* attributes are set by the boot script before React hydrates.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_BOOT_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
