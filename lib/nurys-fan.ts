import 'server-only';
import {cookies} from 'next/headers';
import {json} from './nurys-cms';
export const fanCookie='nurys_fan_pass';
export const codePattern=/^[a-f0-9]{64}$/;
export type FanPost={id:string;title:string;body:string;published_at:string};
export type Fan={id:string;alias:string;alerts:boolean;last_seen:string;posts:FanPost[]};
export async function readFan(code:string):Promise<Fan|null>{if(!codePattern.test(code))return null;return json<Fan|null>('/rest/v1/rpc/nurys_fan_read',undefined,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_code:code})});}
export async function fanCode(){return (await cookies()).get(fanCookie)?.value??'';}
