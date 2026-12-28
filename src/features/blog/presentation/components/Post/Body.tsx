'use client';

import type { ReactElement } from 'react';
import { memo, useLayoutEffect, useMemo, useRef } from 'react';

import { AnimatedGsapDiv } from '@vincecao/animated-in-view';
import DOMPurify from 'isomorphic-dompurify';
import { marked } from 'marked';
import Prism from 'prismjs';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-typescript';

import { PostEntry } from '../../adapters/PostAdapter';

function Body({ body }: { body: PostEntry['body'] }): ReactElement {
  const html = useMemo(
    () => DOMPurify.sanitize(marked.parse(body.replace(/^[\u200B\u200C\u200D\u200E\u200F\uFEFF]/, ''), { async: false })),
    [body]
  );

  const rootRef = useRef<HTMLDivElement | null>(null);

  /**
   * Highlights this post's code blocks with Prism. `useLayoutEffect` is
   * required: Prism mutates the rendered DOM (an external system React does
   * not manage) and must run after `dangerouslySetInnerHTML` is inserted but
   * before paint, so readers never see unhighlighted code. Scoped to this
   * component's root — the markdown is fully rendered at mount, so no delayed
   * re-highlight pass is needed.
   */
  useLayoutEffect(() => {
    rootRef.current
      ?.querySelectorAll('pre code')
      .forEach((el) => Prism.highlightElement(el));
  }, [html]);

  return (
    <div ref={rootRef}>
      <AnimatedGsapDiv
        type="slide-bottom-to-top"
        distance={25}
        delay={550}
        className="prose prose-sm md:prose-base lg:prose-lg prose-zinc dark:prose-invert prose-h1:text-3xl prose-h1:my-8 prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-h5:text-base prose-h5:font-bold"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

export default memo(Body);
