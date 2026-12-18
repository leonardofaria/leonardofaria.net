'use client';

import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import { Tweet } from 'react-tweet';
import { WIDE_WRAPPER } from 'src/lib/rehypePrettyCode';
import Instagram, { getInstagramEmbedUrl } from './Instagram';

type EmbedProps = {
  url?: string;
  type?: 'YouTube' | 'Twitter';
  id?: string;
};

export default function Embed({ url, type, id }: EmbedProps) {
  if (type === 'YouTube' && id) {
    return (
      <div className={`${WIDE_WRAPPER} w-screen lg:w-[56rem]`}>
        <LiteYouTubeEmbed id={id} title="YouTube" />
      </div>
    );
  }

  if (type === 'Twitter' && id) {
    return (
      <div className="flex justify-center">
        <Tweet id={id} apiUrl={`/api/tweet/${id}`} />
      </div>
    );
  }

  if (!url) {
    return null;
  }

  const instagramEmbedUrl = getInstagramEmbedUrl(url);
  if (instagramEmbedUrl) {
    return <Instagram embedUrl={instagramEmbedUrl} />;
  }

  return (
    <p>
      <a href={url} rel="noreferrer" target="_blank">
        {url}
      </a>
    </p>
  );
}
