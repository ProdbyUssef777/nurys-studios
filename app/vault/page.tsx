import ContentHeader from '@/components/ContentHeader';
import EditorialGrid from '@/components/EditorialGrid';
import {getContent} from '@/lib/nurys-cms';
import Link from 'next/link';
export const dynamic='force-dynamic';
export const metadata={title:'NURYS VAULT',description:'Published behind-the-scenes stories and studio notes.'};
export default async function Vault(){const entries=(await getContent('journal')).filter(j=>j.category==='behind-the-scenes').sort((a,b)=>b.date.localeCompare(a.date));return <section className="mx-auto w-full max-w-edge px-6 py-16 md:px-10 md:py-24"><ContentHeader label="02 / BEHIND THE SOUND" title="The Vault." description="Studio notes, creative processes and selected behind-the-scenes stories approved for public viewing." active="/vault"/><Link href="/fan-pass" className="mt-5 inline-block nurys-action">MEMBERS / FAN PASS ↗</Link>{entries.length?<EditorialGrid entries={entries}/>:<div className="mt-8 border border-line p-6 sm:p-10"><p className="nurys-label nurys-accent">AWAITING TRANSMISSION</p><h2 className="mt-4 font-display text-2xl font-bold">The archive is taking shape.</h2><p className="mt-3 text-sm text-smoke">No behind-the-scenes stories have been published yet.</p><Link href="/archive" className="mt-5 inline-block text-sm underline">Explore the public archive ↗</Link></div>}</section>;}

