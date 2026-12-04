import 'server-only';
import { releases, type Release } from '@/data/releases';
import { artists, type Artist } from '@/data/artists';
import { journalEntries, type JournalEntry } from '@/data/journal';
import { visuals, type Visual } from '@/data/visuals';
export type Merch = {slug:string;title:string;description:string;image:string;price:string;orderUrl?:string};
export type Kind = 'releases'|'artists'|'journal'|'visuals'|'merch';
export type CmsMap = {releases:Release;artists:Artist;journal:JournalEntry;visuals:Visual;merch:Merch};
export const kinds:Kind[]=['releases','artists','journal','visuals','merch'];
export const baseline:{[K in Kind]:CmsMap[K][]}={releases,artists,journal:journalEntries,visuals,merch:[]};
export type Row = {kind:Kind;slug:string;data:Record<string,unknown>;updated_at:string;visible_at?:string};
export function config(){const url=process.env.NURYS_SUPABASE_URL?.replace(/\/$/,'');const key=process.env.NURYS_SUPABASE_ANON_KEY;return url&&key?{url,key}:null;}
export async function sb(path:string,token?:string,init:RequestInit={}){
 const c=config();if(!c)throw Error('Supabase is not configured');
 const headers=new Headers(init.headers);headers.set('apikey',c.key);headers.set('Authorization',`Bearer ${token||c.key}`);
 const response=await fetch(c.url+path,{...init,headers,cache:'no-store',signal:init.signal??AbortSignal.timeout(8000)});
 return response;
}
export async function json<T>(path:string,token?:string,init:RequestInit={}):Promise<T>{
 const r=await sb(path,token,init);if(!r.ok)throw Error('Supabase request failed ('+r.status+')');
 const raw=await r.text();return (raw?JSON.parse(raw):null) as T;
}
export async function getContent<K extends Kind>(kind:K):Promise<CmsMap[K][]> {
 const original=baseline[kind];if(!config())return original;
 try{
  const rows=await json<Row[]>(`/rest/v1/nurys_published?select=*&kind=eq.${kind}&order=updated_at.desc`);
  const overrides=new Map(rows.map(r=>[r.slug,{...r.data,slug:r.slug} as unknown as CmsMap[K]]));
  const known=new Set(original.map(r=>r.slug));
  return [...Array.from(overrides.values()).filter(r=>!known.has(r.slug)),...original.map(r=>overrides.get(r.slug)||r)];
 }catch(e){console.error('NURYS CMS read failed',kind);return original;}
}
