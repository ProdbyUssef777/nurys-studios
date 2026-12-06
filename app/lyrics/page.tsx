import Link from 'next/link';
import Image from 'next/image';
import ContentHeader from '@/components/ContentHeader';
import {getContent} from '@/lib/nurys-cms';
import {visibleReleases} from '@/data/releases';
export const dynamic='force-dynamic';
export const metadata={title:'NURYS LYRICS',description:'Published lyrics and release credits from NURYS STUDIOS.'};
export default async function Lyrics(){const releases=visibleReleases(await getContent('releases'));return <section className="mx-auto w-full max-w-edge px-6 py-16 md:px-10 md:py-24"><ContentHeader label="04 / WORDS & CREDITS" title="Lyrics." description="Read the words and credits behind published releases. Lyrics appear only when provided and approved by the label." active="/lyrics"/><div className="mt-8 divide-y divide-line border-y border-line">{releases.map(r=><Link key={r.slug} href={'/music/'+r.slug+'#lyrics'} className="flex min-w-0 items-center gap-4 py-4 sm:gap-6"><div className="relative aspect-square w-16 shrink-0 bg-void sm:w-24"><Image src={r.cover} alt={r.title} fill sizes="96px" className="object-cover"/></div><div className="min-w-0 flex-1"><h2 className="break-words font-display text-lg font-bold sm:text-2xl">{r.title}</h2><p className="mt-1 break-words text-xs text-smoke">{r.artist}</p><p className="nurys-label mt-2 text-smoke">{r.lyrics?.trim()?'LYRICS & CREDITS':'CREDITS / LYRICS NOT PUBLISHED'}</p></div><span aria-hidden="true">↗</span></Link>)}</div>{!releases.length&&<p className="mt-8 text-sm text-smoke">No released music yet.</p>}</section>;}

