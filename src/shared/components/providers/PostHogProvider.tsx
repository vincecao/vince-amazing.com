'use client';

import { Suspense, useEffect } from 'react';

import { usePathname, useSearchParams } from 'next/navigation';
import posthog from 'posthog-js';
import { usePostHog } from 'posthog-js/react';
import { PostHogProvider as PHProvider } from 'posthog-js/react';

export default function PostHogProvider({ children }: { children: React.ReactNode }) {
  /**
   * Initializes the PostHog client once on mount. `useEffect` is required:
   * `posthog.init` mutates a third-party SDK singleton (an external system)
   * and must not run during SSR or render.
   */
  useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
      api_host: '/ingest',
      ui_host: 'https://vince-amazing.com/ingest',
      person_profiles: 'always',
      capture_pageview: false, // manually capture for ssr
    });
  }, []);

  return (
    <PHProvider client={posthog}>
      <SuspendedPostHogPageView />
      {children}
    </PHProvider>
  );
}

function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const posthog = usePostHog();

  /**
   * Captures a `$pageview` on every client-side navigation. `useEffect` is
   * required: pageviews are a side effect of reacting to an external
   * navigation system (the router), not derivable render output, and the
   * beacon must not fire during render (it would double-fire in StrictMode
   * and on re-renders unrelated to navigation).
   */
  useEffect(() => {
    if (pathname && posthog) {
      let url = window.origin + pathname;
      if (searchParams.toString()) {
        url = url + '?' + searchParams.toString();
      }

      posthog.capture('$pageview', { $current_url: url });
    }
  }, [pathname, searchParams, posthog]);

  return null;
}

function SuspendedPostHogPageView() {
  return (
    <Suspense fallback={null}>
      <PostHogPageView />
    </Suspense>
  );
}
