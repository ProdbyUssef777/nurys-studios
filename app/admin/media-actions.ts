'use server';
import { adminToken } from '@/lib/nurys-admin';
import { config, json } from '@/lib/nurys-cms';
const extensions: Record<string,string> = {'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
export async function signMediaUpload(input: {type:string; size:number; approved:boolean}) {
  const token = await adminToken();
  const c = config();
  if (!token || !c) return {ok:false as const,error:'Session expired. Sign in again.'};
  if (!input || input.approved !== true || !Object.prototype.hasOwnProperty.call(extensions,input.type) || !Number.isSafeInteger(input.size) || input.size < 1 || input.size > 20*1024*1024) return {ok:false as const,error:'Choose an approved JPEG, PNG or WebP image up to 20 MB.'};
  const name = crypto.randomUUID()+'.'+extensions[input.type];
  const path = '/storage/v1/object/upload/sign/nurys-media/'+name;
  try {
    const result = await json<{url?:string;token?:string}>(path,token,{method:'POST',headers:{'Content-Type':'application/json','x-upsert':'false'},body:'{}'});
    const signature = result.token || (result.url ? new URL(result.url,c.url).searchParams.get('token') : null);
    if (!signature) throw Error('No upload token');
    // Only this random object can be uploaded. No admin session or service key leaves the server.
    return {ok:true as const,uploadUrl:c.url+path+'?token='+encodeURIComponent(signature),publicUrl:c.url+'/storage/v1/object/public/nurys-media/'+name};
  } catch {return {ok:false as const,error:'Could not authorize upload. Check Supabase Storage permissions or sign in again.'};}
}
