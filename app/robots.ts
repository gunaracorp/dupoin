import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Mesin pencari konvensional + 21 bot AI eksplisit (GPTBot, ClaudeBot, PerplexityBot, dst.) */
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "GoogleOther",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "BingPreview",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "FacebookBot",
  "meta-externalagent",
  "YouBot",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_BOTS.map((ua) => ({ userAgent: ua, allow: "/" as const })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
