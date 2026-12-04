import {NextResponse} from 'next/server';
import {config,json} from '@/lib/nurys-cms';
export async function POST(request:Request){
 if(!config() || process.env.NURYS_ENABLE_DEMO_INBOX !== 'true')return NextResponse.json({error:'Use the email option instead.'},{status:503});
 try{const raw=await request.text();if(raw.length>8000)return NextResponse.json({error:'Submission too large'},{status:413});const d=JSON.parse(raw);if(d.website)return NextResponse.json({error:'Invalid submission'},{status:400});if(d.consent!==true)throw Error('Consent required');const fields=['alias','role','link','instagram','note'];if(fields.some(k=>typeof d[k]!=='string'))throw Error('Invalid fields');const u=new URL(d.link);if(u.protocol!=='https:'||u.username||u.password)throw Error('HTTPS link required');await json('/rest/v1/rpc/nurys_submit_demo',undefined,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_alias:d.alias,p_role:d.role,p_link:u.href,p_instagram:d.instagram,p_note:d.note})});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:'Submission not accepted. Please try later or use email.'},{status:400});}
}
