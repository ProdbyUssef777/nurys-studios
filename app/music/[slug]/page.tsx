import { getContent } from '@/lib/nurys-cms';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { releases, isReleased, visibleReleases } from '@/data/releases';
import { site } from '@/data/site';
import StreamingLinks from '@/components/StreamingLinks';
import SpotifyPreview from '@/components/SpotifyPreview';
import Reveal from '@/components/Reveal';
import SharePage from '@/components/SharePage';
import FavoriteButton from '@/components/FavoriteButton';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return releases.filter((r) => !r.draft).map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const release = (await getContent('releases')).find((r) => r.slug === params.slug && !r.draft);
  if (!release) return {};
  return {
    title: release.title,
    description: `${release.title} by ${release.artist} — ${release.credits}`,
    openGraph: { images: [release.cover] },
    twitter: { images: [release.cover] },
  };
}

export default async function ReleasePage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const release = (await getContent('releases')).find((r) => r.slug === params.slug && !r.draft);
  if (!release) notFound();

  const live = isReleased(release);
  const all = visibleReleases(await getContent('releases'));
  const idx = all.findIndex((r) => r.slug === release.slug);
  const newer = idx > 0 ? all[idx - 1] : undefined;
  const older = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : undefined;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicRecording',
    name: release.title,
    byArtist: { '@type': 'MusicGroup', name: release.artist },
    datePublished: release.publishAt ?? `${release.year}`,
    url: `${site.url}/music/${release.slug}`,
    image: new URL(release.cover, site.url).toString(),
    ...(release.links.spotify && {
      sameAs: [release.links.spotify, release.links.appleMusic, release.links.deezer].filter(
        Boolean
      ),
    }),
  };

  return (
    <div className="px-6 py-32 md:px-10 md:py-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto max-w-edge">
        <Reveal>
          <Link href="/music" className="text-xs text-smoke underline underline-offset-4 hover:text-bone">
            ← Music
          </Link>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16">
          <Reveal>
            <div className="relative aspect-square overflow-hidden bg-void">
              <Image
                src={release.cover}
                alt={release.title}
                fill
                sizes="(min-width: 768px) 380px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </Reveal>

          <Reveal>
            <div>
              {!live && (
                <p className="text-xs tracking-wide2 text-rust">
                  OUT {new Date(release.publishAt!).toLocaleDateString('en-GB', {
                    weekday: 'long',
                    day: '2-digit',
                    month: '2-digit',
                  })}
                </p>
              )}
              <h1 className="mt-2 font-display text-display-md font-bold tracking-tightest">
                {release.title}
              </h1>
              <p className="mt-2 text-base text-bone/70">{release.artist}</p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-smoke">{release.credits}</p>

              {release.tracks && (
                <ol className="mt-8 max-w-md divide-y divide-line border-y border-line">
                  {release.tracks.map((t, i) => (
                    <li key={t.title} className="flex items-baseline gap-4 py-3">
                      <span className="w-5 text-xs text-smoke">{i + 1}</span>
                      <span className="flex-1">
                        <span className="block text-sm text-bone">{t.title}</span>
                        <span className="block text-xs text-smoke">{t.artists}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}

              <div className="mt-10">
                {live ? (
                  <>
                    <StreamingLinks links={release.links} />
                    <SharePage />
                    <FavoriteButton slug={release.slug} />
                    {release.slug === 'swag-up' && <Link href="/chaos" className="mt-4 inline-block text-xs tracking-wide2 underline">FILE / 001 ↗</Link>}
                    {release.links.spotify && (
                      <div className="mt-6">
                        <SpotifyPreview spotifyUrl={release.links.spotify} />
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-smoke">
                    Not out yet —{' '}
                    <Link href="/journal" className="underline underline-offset-4 hover:text-bone">
                      read the announcement
                    </Link>
                    .
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {live&&<section id="lyrics" className="mt-20 scroll-mt-24 border-t border-line pt-10"><p className="nurys-label text-smoke">NURYS / WORDS & CREDITS</p><h2 className="mt-4 font-display text-3xl font-bold">Lyrics & credits.</h2><div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"><div className="min-w-0">{release.lyrics?.trim()?<div dir="auto" className="whitespace-pre-wrap break-words text-base leading-relaxed">{release.lyrics}</div>:<p className="text-sm text-smoke">Lyrics have not been published for this release.</p>}</div><aside className="min-w-0 border border-line p-5"><p className="nurys-label text-smoke">RELEASE CREDITS</p><p className="mt-4 whitespace-pre-line break-words text-sm leading-relaxed">{release.credits}</p><Link href="/lyrics" className="mt-5 inline-block text-xs underline">Browse lyrics & credits ↗</Link></aside></div></section>}

        <nav
          aria-label="More releases"
          className="mt-20 grid grid-cols-2 gap-6 border-t border-line pt-8 text-sm"
        >
          {older ? (
            <Link href={`/music/${older.slug}`} className="group">
              <span className="block text-xs text-smoke">Previous release</span>
              <span className="mt-1 block text-bone/80 group-hover:text-bone">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/music/${newer.slug}`} className="group text-right">
              <span className="block text-xs text-smoke">Next release</span>
              <span className="mt-1 block text-bone/80 group-hover:text-bone">{newer.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </div>
  );
}
