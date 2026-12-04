export const dynamic = 'force-dynamic';
import { getContent } from '@/lib/nurys-cms';
import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [artists,releases,journalEntries] = await Promise.all([getContent('artists'),getContent('releases'),getContent('journal')]);
  const routes = [
    '',
    '/artists',
    '/music',
    '/visuals',
    '/about',
    '/join',
    '/contact',
    '/journal',
    '/press',
    '/privacy',
    '/store',
    '/archive',
    '/worldwide',
    '/live',
    '/id',
    '/tv',
    '/vault',
    '/mag',
    '/lyrics',
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));

  const artistEntries: MetadataRoute.Sitemap = artists.map((a) => ({
    url: `${site.url}/artists/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const releaseEntries: MetadataRoute.Sitemap = releases
    .filter((r) => !r.draft)
    .map((r) => ({
      url: `${site.url}/music/${r.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    }));

  const journalEntriesMap: MetadataRoute.Sitemap = journalEntries.map((e) => ({
    url: `${site.url}/journal/${e.slug}`,
    lastModified: new Date(e.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticEntries, ...artistEntries, ...artists.map(a=>({url:site.url+'/id/'+a.slug})), ...releaseEntries, ...journalEntriesMap];
}
