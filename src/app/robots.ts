import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * Content stays readable for search and AI answer engines, while
 * model-training / dataset crawlers are asked to stay out.
 *
 * Allowed: classic search plus the search/user-fetch agents that
 * answer a person's question with attribution (OAI-SearchBot,
 * ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot,
 * Perplexity-User). They should read /content.json and /llms.txt
 * (plus semantic HTML/JSON-LD) instead of screenshotting the UI.
 *
 * Disallowed: training/dataset crawlers (GPTBot, Google-Extended,
 * Applebot-Extended, CCBot, ClaudeBot, Meta-ExternalAgent, …).
 * robots.txt is voluntary — it is a policy signal, not enforcement;
 * the clone-guard, headers and watermark cover the visual layer.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Googlebot",
          "Bingbot",
          "Applebot",
        ],
        allow: "/",
      },
      {
        userAgent: [
          "GPTBot",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "ClaudeBot",
          "anthropic-ai",
          "Meta-ExternalAgent",
          "Bytespider",
          "Amazonbot",
          "cohere-ai",
          "Diffbot",
          "ImagesiftBot",
          "Omgilibot",
          "Timpibot",
        ],
        disallow: "/",
      },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: site.url + "/sitemap.xml",
  };
}
