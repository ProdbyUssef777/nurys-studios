'use server';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {json} from '@/lib/nurys-cms';
import {fanCookie,fanCode,readFan,codePattern} from '@/lib/nurys-fan';
export async function enterFan(f:FormData){const code=String(f.get('code')??'').trim().toLowerCase();let valid=false;try{valid=Boolean(await readFan(code));}catch{}if(!valid)redirect('/fan-pass?notice=invalid');(await cookies()).set(fanCookie,code,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/fan-pass',maxAge:604800});redirect('/fan-pass');}
export async function leaveFan(){(await cookies()).set(fanCookie,'',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/fan-pass',maxAge:0});redirect('/fan-pass');}
export async function fanPreference(f:FormData){const code=await fanCode();if(!codePattern.test(code))redirect('/fan-pass');const mode=String(f.get('mode')??'');if(!['on','off','seen'].includes(mode))redirect('/fan-pass');let ok=false;try{ok=await json<boolean>('/rest/v1/rpc/nurys_fan_preference',undefined,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_code:code,p_alerts:mode==='seen'?null:mode==='on',p_seen:mode==='seen'})});}catch{}redirect('/fan-pass?notice='+(ok?'saved':'error'));}
