import { ViewTransition, type ReactNode } from 'react';

// Transition type added by <TitleLink> when the user clicks a post title.
export const POST_TITLE_TRANSITION = 'post-title';

// view-transition-name must be a valid CSS ident and unique per page.
function titleTransitionName(permalink: string): string {
  return `title-${permalink.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

/**
 * Morphs a post title between list pages (home, archives, microblog, tags)
 * and the post page, but only for navigations started by clicking a title
 * (<TitleLink>). Other navigations, like going from home to archives, leave
 * titles static even though the same posts appear on both pages.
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
      share={{ [POST_TITLE_TRANSITION]: 'post-title', default: 'none' }}
    >
      {children}
    </ViewTransition>
  );
}
