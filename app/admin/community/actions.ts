'use server';
import {randomBytes,createHash} from 'node:crypto';
import {adminToken} from '@/lib/nurys-admin';
import {json} from '@/lib/nurys-cms';
import {revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const go=(notice:string):never=>redirect('/admin/community?notice='+notice);
export type IssueState={code:string;message:string};
export async function issuePass(_previous:IssueState,f:FormData):Promise<IssueState>{const token=await adminToken();if(!token)return {code:'',message:'Admin sign-in required.'};const alias=String(f.get('alias')??'').trim();if(!alias||alias.length>60)return {code:'',message:'Enter an alias up to 60 characters.'};const code=randomBytes(32).toString('hex');const code_hash=createHash('sha256').update(code).digest('hex');try{await json('/rest/v1/nurys_fan_passes',token,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({alias,code_hash})});}catch{return {code:'',message:'Could not issue pass. Check database setup.'};}revalidatePath('/admin/community');return {code,message:'Pass created. Copy this code now; it cannot be recovered.'};}
export async function revokePass(f:FormData){const token=await adminToken();if(!token)go('unauthorized');const id=String(f.get('id')??'');if(!uuid.test(id))go('invalid');try{await json('/rest/v1/nurys_fan_passes?id=eq.'+id,token!,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({active:false})});}catch{go('error');}revalidatePath('/admin/community');go('revoked');}
export async function savePost(f:FormData){const token=await adminToken();if(!token)go('unauthorized');const title=String(f.get('title')??'').trim(),body=String(f.get('body')??'').trim(),id=String(f.get('id')??'');const publish=f.get('mode')==='publish';if(!title||title.length>160||!body||body.length>8000||(id&&!uuid.test(id)))go('invalid');try{await json('/rest/v1/nurys_fan_posts'+(id?'?id=eq.'+id:''),token!,{method:id?'PATCH':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,body,published:publish,published_at:publish?new Date().toISOString():null})});}catch{go('error');}revalidatePath('/admin/community');go(publish?'published':'draft');}
