import 'server-only';
import { cookies } from 'next/headers';
import { json, config } from './nurys-cms';
export const sessionCookie='nurys_admin_session';
export async function isAdmin(token:string){try{return (await json<boolean>('/rest/v1/rpc/nurys_is_admin',token,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}))===true;}catch{return false;}}
export async function adminToken(){const t=(await cookies()).get(sessionCookie)?.value;return config()&&t&&await isAdmin(t)?t:null;}
