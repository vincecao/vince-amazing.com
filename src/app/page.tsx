import type { ReactElement } from 'react';

import { Avatar, Name } from '@/shared/components/ui';

export default function IndexPage(): ReactElement {
  return (
    <>
      <Name avatar={<Avatar />} />
      {/*
        Self-contained answer block: a plain-language definition agents and
        search engines can extract and cite verbatim. Visible content — hidden
        text would be discounted as a ranking/citation signal.
      */}
      <footer className="fixed bottom-16 md:bottom-4 left-1/2 -translate-x-1/2 w-full max-w-xl px-6 text-center text-xs md:text-sm text-zinc-500 dark:text-zinc-400 font-sans font-extralight">
        <p>
          Lineng Cao is a software engineer. He created{' '}
          <a href="https://castable.vince-amazing.com" className="link-text">
            Castable
          </a>
          , an open-source DLNA and FCast receiver that turns laptops and mobile devices into casting targets.
        </p>
      </footer>
    </>
  );
}
