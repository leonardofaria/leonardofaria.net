import Link from 'next/link';
import { Badge } from 'src/components/UI/Badge';
import { TitleLink } from 'src/components/UI/TitleLink';
import { TitleTransition } from 'src/components/UI/TitleTransition';
import { type Micropost, type Post } from 'src/lib/content';
import { formatPublishedDate } from 'src/lib/utils';

export function PostsByYear({
  year,
  posts,
}: {
  year: string;
  posts: (Post | Micropost)[];
}) {
  return (
    <section className="relative mb-8 flex flex-col md:flex-row">
      <div>
        <h2 className="sticky top-28 z-10 mb-2 shrink-0 grow-0 text-3xl font-semibold text-amethyst-smoke-800 md:w-32 lg:my-0">
          {year}
        </h2>
      </div>

      <ol className="flex w-full list-none flex-col gap-y-8">
        {posts.map((post /* , i */) => {
          const { slug, permalink, title, publishedAt, tags, type } = post;

          return (
            <li
              className="group relative flex flex-col md:mr-4"
              // data-aos="fade-up"
              // data-aos-delay={25 * i}
              key={slug}
            >
              <div className="absolute -inset-4 z-0 hidden scale-95 rounded bg-white opacity-0 transition group-hover:scale-100 group-hover:opacity-100 lg:block" />

              <span className="relative z-10 tracking-tight">
                <TitleLink className="no-underline" href={permalink}>
                  {/* <span className="h-100 w-100 absolute -inset-4 z-20 rounded bg-black opacity-40" /> */}
                  <span className="relative z-10 flex items-center gap-2">
                    {type === 'Micropost' && (
                      <Badge variation="primary">MICROPOST</Badge>
                    )}
                    <TitleTransition permalink={permalink}>
                      <h3 className="text-lg lg:text-xl">{title}</h3>
                    </TitleTransition>
                  </span>
                </TitleLink>
              </span>

              <small className="relative z-10 my-2 flex items-center gap-3 text-sm">
                <time className="text-charade-500" dateTime={publishedAt}>
                  {formatPublishedDate(publishedAt).split(',')[0]}
                </time>

                {tags?.map((tag) => (
                  <Link className="no-underline" href={`tags/${tag}`} key={tag}>
                    <Badge variation="secondary">{tag}</Badge>
                  </Link>
                ))}
              </small>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
