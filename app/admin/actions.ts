'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { baseline, config, json, kinds, sb, type Kind, type Row } from '@/lib/nurys-cms';
import { adminToken,isAdmin,sessionCookie } from '@/lib/nurys-admin';
const val=(f:FormData,k:string)=>String(f.get(k)??'').trim();
const msg=(message:string)=>redirect('/admin?message='+encodeURIComponent(message));
function text(f:FormData,k:string,max=4000,required=true){const v=val(f,k);if((required&&!v)||v.length>max)throw Error('Invalid '+k);return v;}
function choice(f:FormData,k:string,values:string[]){const v=val(f,k);if(!values.includes(v))throw Error('Invalid '+k);return v;}
function webUrl(v:string){if(!v)return '';const u=new URL(v);if(u.protocol!=='https:'||u.username||u.password)throw Error('Use a valid HTTPS link');return u.href;}
function image(v:string){if(/^\/img\/[a-zA-Z0-9/_.-]+$/.test(v)&&!v.includes('..'))return v;const u=webUrl(v);if(!u||!u.startsWith(config()!.url+'/storage/v1/object/public/nurys-media/'))throw Error('Use an existing /img/ path or upload a public image');return u;}
function date(v:string){if(!v)return undefined;if(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v)){const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});const wall=Date.parse(v+'Z');if(!Number.isFinite(wall))throw Error('Invalid date');const hits=[-120,-60,0,60,120].map(offset=>wall-offset*60000).filter(t=>fmt.format(new Date(t)).replace(' ','T')===v);if(hits.length!==1)throw Error('Choose another time: this local time is ambiguous or unavailable');return new Date(hits[0]).toISOString();}if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?(Z|[+-]\d\d:\d\d)$/.test(v)||!Number.isFinite(Date.parse(v)))throw Error('Invalid date');return new Date(v).toISOString();}
async function requiredAdmin(){const t=await adminToken();if(!t)msg('Session expired. Sign in again.');return t!;}
export async function login(f:FormData){let token:string|undefined;let expires=3600;try{const result=await json<{access_token:string;expires_in:number}>('/auth/v1/token?grant_type=password',undefined,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:val(f,'email'),password:val(f,'password')})});if(await isAdmin(result.access_token)){token=result.access_token;expires=result.expires_in;}}catch{}if(!token)msg('Login failed or account is not authorized.');(await cookies()).set(sessionCookie,token!,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',maxAge:Math.min(expires,3600)});redirect('/admin');}
export async function logout(){const token=await adminToken();if(token)try{await sb('/auth/v1/logout?scope=local',token,{method:'POST'});}catch{}(await cookies()).delete(sessionCookie);redirect('/admin');}
export async function save(f:FormData){const token=await requiredAdmin();let error='';const kind=val(f,'kind') as Kind;const slug=val(f,'slug');try{
 if(!kinds.includes(kind)||!/^([a-z0-9]+-)*[a-z0-9]+$/.test(slug)||slug.length>100)throw Error('Invalid kind or slug');
 const publish=val(f,'intent')==='publish';const visible=date(val(f,'publishAt'))||new Date().toISOString();let data:Record<string,unknown>={slug};
 const [oldDraft,oldPublic]=await Promise.all([json<Row[]>(`/rest/v1/nurys_drafts?kind=eq.${kind}&slug=eq.${slug}&select=slug`,token),json<Row[]>(`/rest/v1/nurys_published?kind=eq.${kind}&slug=eq.${slug}&select=slug,visible_at`,token)]);
 if(val(f,'mode')!=='edit'&&(baseline[kind].some(r=>r.slug===slug)||oldDraft.length||oldPublic.length))throw Error('This slug already exists. Select the existing item to edit it.');
 if(publish&&oldPublic[0]?.visible_at&&Date.parse(oldPublic[0].visible_at)<=Date.now()&&Date.parse(visible)>Date.now())throw Error('This item is already public. Save a draft and publish changes immediately when ready; do not reschedule a live item.');
 if(kind==='releases'){
 const year=Number(val(f,'year'));if(!Number.isInteger(year)||year<1900||year>2200)throw Error('Invalid year');
 const tracks=val(f,'tracks')?val(f,'tracks').split('\n').filter(Boolean).map(line=>{const [title,...artist]=line.split('|');if(!title.trim()||!artist.join('|').trim())throw Error('Track format: Title | Artists');return {title:title.trim(),artists:artist.join('|').trim()};}):undefined;
 const links=Object.fromEntries(['spotify','appleMusic','youtube','deezer','iheart'].map(k=>[k,webUrl(val(f,k))]).filter(([,v])=>v));
 data={slug,title:text(f,'title',200),artist:text(f,'artist',400),year,type:choice(f,'type',['single','ep','album','production']),credits:text(f,'credits'),lyrics:text(f,'lyrics',24000,false)||undefined,cover:image(val(f,'cover')),tracks,links,publishAt:date(val(f,'publishAt')),draft:false};
 }else if(kind==='artists'){
 const roles=text(f,'roles',500).split(',').map(v=>v.trim()).filter(Boolean);if(!roles.length)throw Error('Add a role');const instagram=text(f,'instagram',100,false);if(instagram&&!/^@?[a-zA-Z0-9_.]+$/.test(instagram))throw Error('Invalid Instagram handle');
 data={slug,name:text(f,'name',200),roles,category:choice(f,'category',['artist','producer','creative','engineer']),bio:text(f,'bio'),image:image(val(f,'image')),gallery:val(f,'gallery').split('\n').filter(Boolean).map(v=>image(v.trim())),social:instagram?{instagram}:undefined};
 }else if(kind==='journal'){
 const day=val(f,'date');if(!/^\d{4}-\d\d-\d\d$/.test(day)||!Number.isFinite(Date.parse(day)))throw Error('Invalid article date');
 data={slug,title:text(f,'title',200),excerpt:text(f,'excerpt',16000),category:choice(f,'category',['release','announcement','behind-the-scenes','visual','news']),date:day,image:image(val(f,'image'))};
 }else if(kind==='visuals'){
 const aspect=Number(val(f,'aspect'));if(!Number.isFinite(aspect)||aspect<0.05||aspect>20)throw Error('Invalid aspect ratio');
 data={slug,title:text(f,'title',200),credit:text(f,'credit'),category:choice(f,'category',['video','photo','film','direction','design']),aspect,image:image(val(f,'image')),url:webUrl(val(f,'url'))||undefined};
 }else{data={slug,title:text(f,'title',200),description:text(f,'description'),price:text(f,'price',100),image:image(val(f,'image')),orderUrl:webUrl(val(f,'orderUrl'))||undefined};}
 await json('/rest/v1/rpc/nurys_save',token,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_kind:kind,p_slug:slug,p_data:data,p_publish:publish,p_visible_at:visible})});
 }catch(e){error=e instanceof Error?e.message:'Save failed';}
 if(error)msg(error);revalidatePath('/','layout');redirect('/admin?kind='+kind+'&slug='+slug+'&message='+encodeURIComponent(val(f,'intent')==='publish'?'Published or scheduled.':'Draft saved. Live content unchanged.'));
}
export async function upload(f:FormData){const token=await requiredAdmin();let url='';try{const file=f.get('file');if(!(file instanceof File)||!file.size||file.size>4*1024*1024)throw Error('Choose an image under 4 MB');const ext:Record<string,string>={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};if(!ext[file.type])throw Error('Only JPEG, PNG, WebP');if(val(f,'public')!=='yes')throw Error('Confirm the image may be public');const name=crypto.randomUUID()+'.'+ext[file.type];const res=await sb('/storage/v1/object/nurys-media/'+name,token,{method:'POST',headers:{'Content-Type':file.type,'x-upsert':'false'},body:file});if(!res.ok)throw Error('Upload failed');url=config()!.url+'/storage/v1/object/public/nurys-media/'+name;}catch(e){msg(e instanceof Error?e.message:'Upload failed');}redirect('/admin?tab=media&uploaded='+encodeURIComponent(url));}
export async function demoStatus(f:FormData){const token=await requiredAdmin();try{const id=val(f,'id');if(!/^\d+$/.test(id))throw Error('Invalid id');const status=choice(f,'status',['new','reviewed','shortlisted','declined']);await json('/rest/v1/nurys_demos?id=eq.'+id,token,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status})});}catch{msg('Could not update demo.');}redirect('/admin?tab=demos');}
