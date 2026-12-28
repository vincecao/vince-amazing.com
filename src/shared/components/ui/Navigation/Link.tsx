import type { AnchorHTMLAttributes, ReactElement, ReactNode } from 'react';
import { memo } from 'react';

import Link from 'next/link';

interface NavigationLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  className?: string;
}

function NavigationLink({ href, children, className, ...rest }: NavigationLinkProps): ReactElement {
  return (
    <Link
      href={href}
      className={className ?? "font-['Mansalva'] cursor-pointer link-text inline-block"}
      {...rest}
    >
      {children}
    </Link>
  );
}

export default memo(NavigationLink);
