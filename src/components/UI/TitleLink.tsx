'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { addTransitionType, startTransition, type ComponentProps } from 'react';
import { POST_TITLE_TRANSITION } from './TitleTransition';

type TitleLinkProps = Omit<
  ComponentProps<typeof Link>,
  'href' | 'onNavigate'
> & {
  href: string;
};

/**
 * A Link that tags its navigation with the post-title transition type, so the
 * clicked title morphs into the post page heading.
 */
export function TitleLink({ href, ...rest }: TitleLinkProps) {
  const router = useRouter();

  function handleNavigate(event: { preventDefault: () => void }): void {
    event.preventDefault();
    startTransition(() => {
      addTransitionType(POST_TITLE_TRANSITION);
      router.push(href);
    });
  }

  return <Link href={href} onNavigate={handleNavigate} {...rest} />;
}
