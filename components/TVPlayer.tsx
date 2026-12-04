'use client';
import {useState} from 'react';
import Image from 'next/image';
import {youtubeId} from '@/lib/nurys-video';
export type TVItem={key:string;title:string;credit:string;image:string;url:string};
export default function TVPlayer({items}:{items:TVItem[]}){
 const [selected,setSelected]=useState<string|null>(null);
 return <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{items.map(item=>{const id=youtubeId(item.url),open=selected===item.key&&id;return <article key={item.key} className="min-w-0 border border-line bg-ink"><div className="relative aspect-video overflow-hidden bg-void">{open?<iframe className="h-full w-full border-0" title={item.title} src={'https://www.youtube-nocookie.com/embed/'+id} allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<><Image src={item.image} alt={item.title} fill sizes="(min-width:1024px) 33vw,(min-width:640px) 50vw,100vw" className="object-contain"/>{id?<button type="button" aria-label={'Load video: '+item.title} onClick={()=>setSelected(item.key)} className="absolute inset-0 flex items-center justify-center bg-black/20"><span className="nurys-tv-play" aria-hidden="true">▶</span></button>:<a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={'Watch '+item.title} className="absolute inset-0 flex items-center justify-center bg-black/20"><span className="nurys-tv-play" aria-hidden="true">↗</span></a>}</>}</div><div className="p-4 sm:p-5"><h2 className="break-words font-display text-xl font-bold">{item.title}</h2><p className="mt-2 break-words text-xs text-smoke">{item.credit}</p><div className="mt-4 flex flex-wrap gap-4 text-xs"><a href={item.url} target="_blank" rel="noopener noreferrer" className="underline">Open original ↗</a>{open&&<button type="button" onClick={()=>setSelected(null)} className="underline">Close player</button>}</div></div></article>;})}</div>;
}

