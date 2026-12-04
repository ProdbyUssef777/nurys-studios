import {getContent} from '@/lib/nurys-cms';
import {visibleReleases} from '@/data/releases';
import FavoritesList from '@/components/FavoritesList';
export const dynamic='force-dynamic';
export const metadata={title:'Favorites',robots:{index:false,follow:false}};
export default async function Favorites(){const items=visibleReleases(await getContent('releases')).map(({slug,title,artist,cover})=>({slug,title,artist,cover}));return <section className="mx-auto w-full max-w-edge px-6 py-20 md:px-10 md:py-32"><p className="nurys-label text-smoke">NURYS / YOUR COLLECTION</p><h1 className="mt-5 font-display text-display-lg font-bold">Favorites.</h1><p className="mt-4 text-sm text-smoke">Saved on this browser only. No sign-in required.</p><FavoritesList items={items}/></section>}

