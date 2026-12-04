import {getContent} from '@/lib/nurys-cms';
import WorldwideNetwork from '@/components/WorldwideNetwork';
export const dynamic='force-dynamic';
export const metadata={title:'NURYS Worldwide'};
export default async function Worldwide(){const artist=(await getContent('artists')).find(a=>a.slug==='sultanmoussa'&&/Egyptian/i.test(a.bio));return <section className="mx-auto max-w-edge px-6 py-20 md:px-10 md:py-32"><p className="text-xs tracking-wide2 text-smoke">MOROCCO → AFRICA → WORLDWIDE</p><h1 className="mt-4 font-display text-display-lg font-bold tracking-tightest">Worldwide.</h1><p className="mt-4 text-sm text-smoke">An interactive view of the label base and confirmed roster connections.</p><WorldwideNetwork egyptArtist={artist?{name:artist.name,slug:artist.slug}:undefined}/></section>}

