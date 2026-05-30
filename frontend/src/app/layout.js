import { API_BASE } from "../lib/api.js";
import { resolveMediaUrl } from "../lib/media.js";
import { defaultSiteSettings, normalizeSiteSettings } from "../../../shared/defaultContent.js";
import "./globals.css";

export const dynamic = "force-dynamic";

async function getLayoutSettings() {
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return defaultSiteSettings;
  }

  try {
    const response = await fetch(`${API_BASE}/api/settings`, { cache: "no-store" });
    if (!response.ok) {
      return defaultSiteSettings;
    }

    const payload = await response.json();
    return normalizeSiteSettings(payload.settings || defaultSiteSettings);
  } catch {
    return defaultSiteSettings;
  }
}

export async function generateMetadata() {
  const settings = await getLayoutSettings();
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "NewTech Agency";

  return {
    title: {
      default: settings.agencyName || siteName,
      template: `%s | ${settings.agencyName || siteName}`
    },
    description: settings.description || "Small-team agency website with Next.js, Node.js, and MongoDB.",
    icons: {
      icon: settings.favicon?.url ? resolveMediaUrl(settings.favicon.url) : "/favicon.svg"
    }
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
