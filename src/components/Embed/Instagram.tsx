const INSTAGRAM_POST_PATH =
  /instagram\.com\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/;

export function getInstagramEmbedUrl(url: string): string | null {
  const match = url.match(INSTAGRAM_POST_PATH);
  if (!match) return null;

  const [, kind, id] = match;
  return `https://www.instagram.com/${kind}/${id}/embed/`;
}

type InstagramProps = {
  embedUrl: string;
};

export default function Instagram({ embedUrl }: InstagramProps) {
  return (
    <div className="mx-auto my-6 w-full max-w-[540px]">
      <iframe
        src={embedUrl}
        title="Instagram post"
        loading="lazy"
        className="h-[640px] w-full rounded-lg border border-gray-200 bg-white dark:border-gray-700"
        allowFullScreen
      />
    </div>
  );
}
