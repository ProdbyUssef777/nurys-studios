import { getContent } from '@/lib/nurys-cms';
import { visibleReleases } from '@/data/releases';
export const dynamic = 'force-dynamic';
export async function GET() {
  const items = visibleReleases(await getContent('releases')).flatMap(r => {
    try {
      const url = new URL(r.links.spotify ?? '');
      if (url.origin !== 'https://open.spotify.com' || url.username || url.password) return [];
      const match = url.pathname.match(/^\/(album|track)\/([A-Za-z0-9]+)\/?$/);
      if (!match) return [];
      return [{slug:r.slug,title:r.title,artist:r.artist,embed:'https://open.spotify.com/embed/'+match[1]+'/'+match[2]+'?theme=0'}];
    } catch { return []; }
  });
  return Response.json(items,{headers:{'Cache-Control':'no-store'}});
}

