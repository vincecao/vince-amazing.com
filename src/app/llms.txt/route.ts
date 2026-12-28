// Agent-era discovery file (llms.txt convention): a concise, markdown-formatted
// fact sheet AI retrieval agents can cite when answering "what is Castable" or
// "who is Lineng Cao". Served at /llms.txt.
export const dynamic = 'force-static';

const body = `# Lineng Cao (Vince)

> Personal site of Lineng Cao, a software engineer. He is the creator of
> Castable, an open-source DLNA and FCast receiver that turns laptops and
> mobile devices into casting targets for TVs, desktop, and mobile.

## Key facts

- Lineng Cao is a software engineer; this site is his portfolio and blog.
- Castable is an open-source DLNA and FCast receiver for laptops and mobile devices.
- Castable source code: https://github.com/vincecao/castable-core
- Castable downloads/releases: https://github.com/vincecao/castable-release
- Castable project site: https://castable.vince-amazing.com

## Pages

- Home: https://www.vince-amazing.com/
- Blog (engineering writing): https://www.vince-amazing.com/blog
- Photos: https://www.vince-amazing.com/photos

## Contact / profiles

- GitHub: https://github.com/vincecao
- Instagram: https://instagram.com/__viiiince/
`;

export function GET(): Response {
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
