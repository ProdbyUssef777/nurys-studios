'use client';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
const destinations=[['Home','/'],['Music','/music'],['Artists','/artists'],['Visuals','/visuals'],['Archive','/archive'],['Worldwide','/worldwide'],['Live','/live'],['Store','/store'],['Artist IDs','/id'],['Journal','/journal'],['About','/about'],['Join','/join'],['Contact','/contact'],['Press','/press'],['Χ Α Ο Σ — upcoming EP','/chaos']];
export default function PublicShell({children}:{children:React.ReactNode}){
 const pathname=usePathname();const dialog=useRef<HTMLDialogElement>(null);const field=useRef<HTMLInputElement>(null);const [query,setQuery]=useState('');
 const admin=pathname==='/admin'||pathname.startsWith('/admin/');
 function open(){setQuery('');dialog.current?.showModal();field.current?.focus();}
 useEffect(()=>{dialog.current?.close();},[pathname]);
 useEffect(()=>{if(admin)return;function key(e:KeyboardEvent){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setQuery('');if(!dialog.current?.open)dialog.current?.showModal();field.current?.focus();}}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[admin]);
 return <div className={admin?'flex min-h-screen flex-col':'nurys-public flex min-h-screen flex-col'}>{children}{!admin&&<><button type="button" className="nurys-explore" onClick={open} aria-label="Open site explorer"><span aria-hidden="true">⌘</span> EXPLORE <span className="hidden sm:inline">/ K</span></button><dialog ref={dialog} className="nurys-dialog" aria-label="Explore NURYS"><div className="flex items-center justify-between gap-4"><p className="nurys-label">NURYS / INDEX</p><button type="button" className="nurys-small-button" onClick={()=>dialog.current?.close()}>CLOSE ×</button></div><input ref={field} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a section…" aria-label="Find a section" className="mt-5 w-full border border-line bg-ink p-3 text-bone"/><div className="mt-4 grid grid-cols-1 gap-1 sm:grid-cols-2">{destinations.filter(([name])=>name.toLowerCase().includes(query.toLowerCase())).map(([name,href])=><Link key={href} href={href} onClick={()=>dialog.current?.close()} className="flex items-center justify-between border-b border-line py-3 text-sm">{name}<span aria-hidden="true">↗</span></Link>)}</div></dialog></>}</div>;
}

