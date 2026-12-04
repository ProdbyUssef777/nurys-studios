import Link from 'next/link';
import Image from 'next/image';
import {getContent} from '@/lib/nurys-cms';
export const dynamic='force-dynamic';
export const metadata={title:'NURYS ID'};
export default async function IDs(){const artists=await getContent('artists');return <section className="mx-auto max-w-edge px-6 py-20 md:px-10 md:py-32"><p className="text-xs tracking-wide2 text-smoke">NURYS / DIGITAL ARTIST CARDS</p><h1 className="mt-4 font-display text-display-lg font-bold">NURYS ID.</h1><p className="mt-4 text-sm text-smoke">Public artist profile cards. Not access credentials.</p><div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">{artists.map(a=><Link key={a.slug} href={'/id/'+a.slug} className="min-w-0 border border-line p-3"><div className="relative aspect-[4/5]"><Image src={a.image} alt={a.name} fill sizes="(min-width:768px) 25vw,50vw" className="object-cover"/></div><h2 className="mt-3 break-words font-display text-lg font-bold">{a.name}</h2><p className="mt-1 break-words text-xs text-smoke">{a.roles.join(' / ')}</p></Link>)}</div></section>}

