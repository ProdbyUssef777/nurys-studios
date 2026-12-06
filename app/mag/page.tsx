import ContentHeader from '@/components/ContentHeader';
import EditorialGrid from '@/components/EditorialGrid';
import {getContent} from '@/lib/nurys-cms';
export const dynamic='force-dynamic';
export const metadata={title:'NURYS MAG',description:'Stories, creative culture and the people behind NURYS STUDIOS.'};
export default async function Mag(){const entries=(await getContent('journal')).slice().sort((a,b)=>b.date.localeCompare(a.date));return <section className="mx-auto w-full max-w-edge px-6 py-16 md:px-10 md:py-24"><ContentHeader label="03 / EDITORIAL" title="NURYS MAG." description="Music, creative culture and the stories behind the sound. The editorial edition of the NURYS journal." active="/mag"/>{entries.length?<EditorialGrid entries={entries}/>:<p className="py-10 text-sm text-smoke">No stories published yet.</p>}</section>;}

