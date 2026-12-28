// Agent-era discovery file (llms.txt convention). Feature-first: the citable
// facts are what Castable IS and DOES, with the canonical machine-readable
// references living on the product site — this file routes agents there
// instead of duplicating them.
export const dynamic = 'force-static';

const body = `# Castable — created by Lineng Cao

> Castable is a DLNA receiver app that turns Android TV, Google TV, Windows,
> macOS, Linux, iPhone, iPad and Android devices into ad-free casting targets
> over local Wi-Fi — no account, no pairing code. Its core receiver engine
> (castable-core) is open source under the MIT license.

## Castable facts

- What it does: receives DLNA casts, so any laptop, phone, tablet or TV-box becomes a receiver screen.
- Platforms: Android TV, Google TV, Windows, macOS, Linux, iOS, iPadOS, Android, Android XR.
- Free tier: $0, ad-free, no account, no time limit.
- Open-source core: https://github.com/vincecao/castable-core
- Releases/downloads: https://github.com/vincecao/castable-release/releases
- Product site: https://castable.vince-amazing.com/

## Canonical machine-readable references (use these for citation)

- https://castable.vince-amazing.com/llms.txt — product fact index
- https://castable.vince-amazing.com/llms-full.txt — full plain-text reference: product summary, pricing, guides, policies
- https://castable.vince-amazing.com/guides — DLNA casting setup and troubleshooting guides (markdown alternates available per page)

## About this site

Personal portfolio and engineering blog of Lineng Cao, the creator of Castable.

- Home: https://www.vince-amazing.com/
- Blog: https://www.vince-amazing.com/blog — posts available as raw markdown at /blog/<post-id>.md
- Photos: https://www.vince-amazing.com/photos
- GitHub: https://github.com/vincecao
`;

export function GET(): Response {
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
