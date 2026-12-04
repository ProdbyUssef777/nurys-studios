import Image from 'next/image';
import Link from 'next/link';
import {getContent} from '@/lib/nurys-cms';
import {visibleReleases} from '@/data/releases';
import SharePage from '@/components/SharePage';
export const dynamic='force-dynamic';
export const metadata={title:'Χ Α Ο Σ',robots:{index:false,follow:false}};
export default async function Chaos(){const single=visibleReleases(await getContent('releases')).find(r=>r.slug==='swag-up');return <section className="grain relative overflow-hidden px-6 py-24 md:px-10 md:py-40"><div className="relative mx-auto max-w-edge"><p className="text-xs tracking-wide2 text-smoke">NURYS / PROJECT FILE · UPCOMING EP</p><h1 className="mt-6 break-words font-display text-display-lg font-bold tracking-tightest">Χ Α Ο Σ</h1><p className="mt-4 font-display text-2xl font-bold">NO ORDER. NO RULES.</p><p className="mt-5 text-sm text-smoke">Upcoming EP. The full project has not been released yet. Release date to be announced.</p>{single&&<div className="mt-12 grid gap-6 border-t border-line pt-8 md:grid-cols-2"><div className="relative aspect-square max-w-md"><Image src={single.cover} alt={single.title+' — single artwork'} fill sizes="(min-width:768px) 50vw,100vw" className="object-contain"/></div><div><p className="text-xs tracking-wide2 text-smoke">001 / FIRST SINGLE · OUT NOW</p><h2 className="mt-4 font-display text-4xl font-bold">{single.title}</h2><p className="mt-3 text-sm text-smoke">{single.artist}</p><Link href={'/music/'+single.slug} className="mt-8 inline-block border border-bone px-5 py-3 text-xs tracking-wide2">EXPLORE RELEASE</Link></div></div>}<SharePage/><Link href="/music" className="mt-8 inline-block text-xs underline">← Back to music</Link></div></section>}

