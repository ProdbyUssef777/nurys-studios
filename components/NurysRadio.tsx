'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
type Item = {slug:string;title:string;artist:string;embed:string};
function Player(){
 const [open,setOpen]=useState(false),[active,setActive]=useState(false),[items,setItems]=useState<Item[]>([]),[index,setIndex]=useState(0),[status,setStatus]=useState('');
 useEffect(()=>{if(!active)return;const controller=new AbortController();fetch('/api/radio',{signal:controller.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json() as Promise<Item[]>;}).then(data=>{setItems(data);setIndex(0);setStatus(data.length?'':'No Spotify releases available yet.');}).catch(()=>{if(!controller.signal.aborted)setStatus('Radio unavailable. Please try again.');});return()=>controller.abort();},[active]);
 const track=items[index];
 function launch(){setOpen(true);if(!active){setStatus('Loading catalogue…');setActive(true);}}
 function stop(){setActive(false);setOpen(false);setItems([]);setStatus('');}
 useEffect(()=>{const handler=()=>{setOpen(true);if(!active){setStatus('Loading catalogue…');setActive(true);}};window.addEventListener('nurys:open-radio',handler);return()=>window.removeEventListener('nurys:open-radio',handler);},[active]);
 return <aside data-open={open} className="nurys-radio fixed z-40 bottom-4 right-4 w-fit max-w-[calc(100vw-2rem)] print:hidden" aria-label="NURYS Radio">
  {!open&&<button type="button" onClick={launch} className="flex items-center gap-3 border border-bone bg-ink px-4 py-3 text-xs font-semibold tracking-wide2 shadow-lg"><span aria-hidden="true">{active?'◉':'▶'}</span> NURYS RADIO</button>}
  {active&&<div hidden={!open} className="w-[350px] max-w-full overflow-y-auto border border-bone/40 bg-ink p-4 shadow-2xl" style={{maxHeight:'calc(100dvh - 2rem)'}}>
   <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs tracking-wide2 text-smoke">NURYS / RADIO</p><div className="flex gap-3"><button type="button" onClick={()=>setOpen(false)} className="text-xs underline">Minimize</button><button type="button" onClick={stop} className="text-xs underline">Stop & close</button></div></div>
   {track?<><p className="mt-4 break-words font-display text-xl font-bold">{track.title}</p><p className="mt-1 break-words text-xs text-smoke">{track.artist}</p><div className="mt-4 flex items-center justify-between gap-3 text-xs"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)} className="border border-line px-3 py-2 disabled:opacity-30">Previous</button><span>{index+1} / {items.length}</span><button type="button" disabled={index===items.length-1} onClick={()=>setIndex(i=>i+1)} className="border border-line px-3 py-2 disabled:opacity-30">Next</button></div><iframe key={track.embed} src={track.embed} title={'Spotify player: '+track.title} width="100%" height="152" className="mt-4 border-0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"/><Link href={'/music/'+track.slug} onClick={()=>setOpen(false)} className="mt-3 inline-block text-xs underline">Release details</Link></>:<p role="status" className="mt-4 text-sm text-smoke">{status}</p>}
   <p className="mt-3 text-[11px] leading-relaxed text-smoke">Powered by Spotify. Playback depends on Spotify availability and your account. Select play in the embed.</p>
  </div>}
 </aside>;
}
export default function NurysRadio(){const pathname=usePathname();return pathname==='/admin'||pathname.startsWith('/admin/')?null:<Player/>;}

