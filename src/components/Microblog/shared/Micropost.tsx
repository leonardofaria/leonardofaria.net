'use client';

import { useMDXComponent } from '@content-collections/mdx/react';
import Image from 'next/image';
import Link from 'next/link';
import { Playground } from 'src/components/Playground';
import { A, Badge, H1, TitleLink, TitleTransition } from 'src/components/UI';
import { type Micropost as MicropostType } from 'src/lib/content';
import { CONTENT_STYLES_WRAPPER } from 'src/lib/rehypePrettyCode';
import { formatPublishedDate } from 'src/lib/utils';
import Embed from '../../Embed';

export default function Micropost({ micropost }: { micropost: MicropostType }) {
  const {
    title,
    publishedAt,
    tags,
    slug,
    // ogImage,
    body,
  } = micropost;
  const MDXContent = useMDXComponent(body);

  return (
    <>
      <header className="pb-6 pt-10 text-center">
        <small className="mb-4 flex items-center justify-center gap-3 text-center text-sm">
          <time
            className="dt-published text-charade-500"
            dateTime={publishedAt}
          >
            {formatPublishedDate(publishedAt)}
          </time>

          {tags?.map((tag) => (
            <Link
              className="p-category"
              href={`/microblog/tags/${tag}`}
              key={tag}
            >
              <Badge variation="secondary">{tag}</Badge>
            </Link>
          ))}
        </small>

        <H1>
          <TitleTransition permalink={`/microblog/${slug}`}>
            <TitleLink
              className="p-name u-url inline-block"
              href={`/microblog/${slug}`}
            >
              {title}
            </TitleLink>
          </TitleTransition>
        </H1>
      </header>

      {micropost.link && <Embed url={micropost.link} />}

      <div className={`e-content ${CONTENT_STYLES_WRAPPER}`}>
        <MDXContent components={{ A, Playground, Embed, Image }} />
      </div>

      <footer className="hidden">
        Written by
        <a className="p-author h-card" rel="author">
          Leonardo Faria
        </a>
      </footer>
    </>
  );
}
