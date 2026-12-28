import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      // One wildcard allow-all: AI search crawlers (OAI-SearchBot, Claude-SearchBot,
      // PerplexityBot) and user-triggered retrieval agents inherit it. Named groups
      // would replace — not extend — this rule per RFC 9309, so exceptions belong
      // here only as deliberate blocks.
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://www.vince-amazing.com/sitemap.xml',
  };
}
