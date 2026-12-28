'use client';

import type { ComponentProps, MouseEvent } from 'react';

import { goToSection } from '@/components/Layout/SectionScroller/navigate';

// The page is one document, so a section link just asks SectionScroller to move the URL and
// scroll. A Link would run a router transition that fetches and re-renders the whole page.
const SectionLink = ({
  href,
  onClick,
  ...props
}: ComponentProps<'a'> & { href: string }) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    if (goToSection(href.split('/')[1] || 'top')) event.preventDefault();
  };

  return <a href={href} onClick={handleClick} {...props} />;
};

export default SectionLink;
