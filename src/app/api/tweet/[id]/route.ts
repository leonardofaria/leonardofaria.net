import { NextResponse } from 'next/server';
import { getTweet } from 'react-tweet/api';

// Proxies X's syndication API so the client-side <Tweet /> doesn't depend on
// react-tweet's public demo endpoint.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ error: 'Invalid tweet id' }, { status: 400 });
  }

  try {
    const tweet = await getTweet(id);
    return NextResponse.json(
      { data: tweet ?? null },
      {
        status: tweet ? 200 : 404,
        headers: {
          'Cache-Control':
            'public, s-maxage=86400, stale-while-revalidate=604800',
        },
      },
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Bad request' },
      { status: 400 },
    );
  }
}
