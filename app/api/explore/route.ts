import {getContent} from '@/lib/nurys-cms';
import {visibleReleases} from '@/data/releases';
export const dynamic='force-dynamic';
export async function GET(){
 const [music,artists,journal,visuals]=await Promise.all([getContent('releases'),getContent('artists'),getContent('journal'),getContent('visuals')]);
 const items=[
 ...visibleReleases(music).map(r=>({type:'Music',title:r.title,detail:[r.artist,r.credits,...(r.tracks??[]).map(t=>t.title+' '+t.artists)].join(' · '),href:'/music/'+r.slug})),
 ...artists.map(a=>({type:'Artist',title:a.name,detail:a.roles.join(' / '),href:'/artists/'+a.slug})),
 ...journal.map(j=>({type:'Journal',title:j.title,detail:j.category,href:'/journal/'+j.slug})),
 ...visuals.map(v=>({type:'Visual',title:v.title,detail:v.credit,href:'/archive#visuals'}))];
 return Response.json(items,{headers:{'Cache-Control':'no-store'}});
}

