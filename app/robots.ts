import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/seo";

// The /snap and /tiktok variants are ad-campaign-specific duplicates of the
// main service landing pages (used for tracking, not organic content) —
// keep them out of search indexes to avoid duplicate-content dilution.
const AD_VARIANTS = [
  "/nursing/snap",
  "/nursing/tiktok",
  "/physio/snap",
  "/physio/tiktok",
  "/companion/snap",
  "/companion/tiktok",
  "/lab/snap",
  "/lab/tiktok",
  "/vitamins/snap",
  "/vitamins/tiktok",
  "/baby-care/snap",
  "/baby-care/tiktok",
  "/doctor-visit/snap",
  "/doctor-visit/tiktok",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", ...AD_VARIANTS] },
      // Explicitly welcome AI answer-engine crawlers.
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Claude-User", allow: "/" },
      { userAgent: "anthropic-ai", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Perplexity-User", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "Applebot-Extended", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
