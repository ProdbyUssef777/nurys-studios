import ContentHeader from '@/components/ContentHeader';
import TVPlayer,{type TVItem} from '@/components/TVPlayer';
import {getContent} from '@/lib/nurys-cms';
import {visibleReleases} from '@/data/releases';
import {youtubeId} from '@/lib/nurys-video';
export const dynamic='force-dynamic';
export const metadata={title:'NURYS TV',description:'Official music videos and films from the NURYS creative collective.'};
function safeUrl(value?:string){try{const u=new URL(value??'');return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
export default async function TV(){const [visuals,releases]=await Promise.all([getContent('visuals'),getContent('releases')]);const items:TVItem[]=[],seen=new Set<string>();function push(item:TVItem){const key=youtubeId(item.url)??item.url;if(!seen.has(key)){seen.add(key);items.push(item);}}
 for(const v of visuals){const url=safeUrl(v.url);if(url&&(v.category==='video'||v.category==='film'))push({key:'v-'+v.slug,title:v.title,credit:v.credit,image:v.image,url});}
 for(const r of visibleReleases(releases)){const url=safeUrl(r.links.youtube);if(url&&youtubeId(url))push({key:'r-'+r.slug,title:r.title,credit:r.artist,image:r.cover,url});}
 return <section className="mx-auto w-full max-w-edge px-6 py-16 md:px-10 md:py-24"><ContentHeader label="01 / SCREEN" title="NURYS TV." description="Music videos, films and visual transmissions. Select a video to load the player — nothing plays automatically." active="/tv"/>{items.length?<TVPlayer items={items}/>:<p className="py-10 text-sm text-smoke">No videos have been published yet.</p>}</section>;
}

