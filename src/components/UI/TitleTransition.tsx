import { ViewTransition, type ReactNode } from 'react';

// view-transition-name must be a valid CSS ident and unique per page.
function titleTransitionName(permalink: string): string {
  return `title-${permalink.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

/**
 * Morphs a post title between list pages (home, archives, microblog, tags)
 * and the post page. Only animates when the same title exists on both sides;
 * unmatched titles stay static so long lists don't spawn hundreds of groups.
 */
export function TitleTransition({
  permalink,
  children,
}: {
  permalink: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      default="none"
      name={titleTransitionName(permalink)}
      share="post-title"
    >
      {children}
    </ViewTransition>
  );
}
