import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getContent} from '@/lib/nurys-cms';
import SharePage from '@/components/SharePage';
export const dynamic='force-dynamic';
export default async function ID({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const artist=(await getContent('artists')).find(a=>a.slug===slug);if(!artist)notFound();return <section className="mx-auto max-w-xl px-6 py-20 md:py-32"><Link href="/id" className="text-xs underline">← All artist cards</Link><article className="mt-6 overflow-hidden border border-bone/40 p-4 sm:p-8"><div className="flex justify-between gap-3 text-xs tracking-wide2"><strong>NURYS® ID</strong><span>PUBLIC PROFILE</span></div><div className="relative mt-5 aspect-[4/5] overflow-hidden bg-void"><Image src={artist.image} alt={artist.name} fill sizes="(min-width:640px) 500px,90vw" className="object-cover" priority/></div><p className="mt-5 break-words text-xs tracking-wide2 text-smoke">{artist.slug.toUpperCase()}</p><h1 className="mt-2 break-words font-display text-3xl font-bold sm:text-5xl">{artist.name}</h1><p className="mt-3 break-words text-sm">{artist.roles.join(' / ')}</p><div className="mt-5 border-t border-line pt-4 text-xs text-smoke">NURYS STUDIOS / CREATIVE COLLECTIVE</div></article><Link href={'/artists/'+artist.slug} className="mt-6 inline-block underline">Full artist profile ↗</Link><SharePage/><p className="mt-4 text-xs text-smoke">Digital profile card, not a credential or proof of identity.</p></section>}

