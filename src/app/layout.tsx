import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site-url";
import { fontVariables } from "./fonts";
import { SettingsProvider } from "@/lib/settings";
import { SETTINGS_BOOT_SCRIPT } from "@/lib/settings-boot";
import { NavRail } from "@/components/chrome/NavRail";
import { Folio } from "@/components/chrome/Folio";
import { Footer } from "@/components/chrome/Footer";
import { CrtOverlay } from "@/components/fx/CrtOverlay";
import { CursorTrail } from "@/components/fx/CursorTrail";
import { Bit16Filter } from "@/components/fx/Bit16Filter";
import { SoundDirector } from "@/components/sound/SoundDirector";
import { Konami } from "@/components/eggs/Konami";
import { ReadTracker } from "@/components/arcade/ReadTracker";
import { ArcadeToast } from "@/components/arcade/ArcadeToast";
import { IntroFilm } from "@/components/chrome/IntroFilm";
import { INTRO_BOOT_SCRIPT } from "@/lib/intro";
import "./globals.css";

const TAGLINE = "A world of golden light, and the shadow that pays for it.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ENUK – Tales of Luna · Slyderverse Monthly, Issue #02: Christmas Edition",
    template: "%s · ENUK – Tales of Luna",
  },
  description: `${TAGLINE} A single-player HD-2D fantasy RPG: seven heroes, three rings of a living world, and a secret turning beneath it all.`,
  applicationName: "ENUK – Tales of Luna",
  openGraph: {
    type: "website",
    siteName: "ENUK – Tales of Luna",
    title: "ENUK – Tales of Luna",
    description: TAGLINE,
    images: [
      {
        url: "/assets/og/issue02.jpg",
        width: 1200,
        height: 630,
        alt: "Merry Christmas from Enuk: the seven heroes in winter clothes under a snowy village tree",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/assets/og/issue02.jpg"] },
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
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_BOOT_SCRIPT + INTRO_BOOT_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SettingsProvider>
          <NavRail />
          {children}
          <Footer />
          <Folio />
          <CursorTrail />
          <SoundDirector />
          <Konami />
          <IntroFilm />
          <ArcadeToast />
          <ReadTracker />
        </SettingsProvider>
        <CrtOverlay />
        <Bit16Filter />
      </body>
    </html>
  );
}
