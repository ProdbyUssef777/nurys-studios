'use client';
import {useState} from 'react';
import Image from 'next/image';
import {youtubeId} from '@/lib/nurys-video';
export default function ChaosVideo({url,cover,title}:{url:string;cover:string;title:string}){
 const [open,setOpen]=useState(false);const id=youtubeId(url);
 if(!id)return null;
 return <section className="chaos-screen-section" aria-label="Official video"><p className="nurys-label chaos-lime">VISUAL TRANSMISSION / OFFICIAL</p><div className="chaos-video mt-5 relative aspect-video overflow-hidden border border-line bg-void">{open?<iframe className="h-full w-full border-0" title={title+' official video'} src={'https://www.youtube-nocookie.com/embed/'+id} allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<button type="button" onClick={()=>setOpen(true)} className="absolute inset-0 flex items-center justify-center" aria-label={'Load video: '+title}><Image src={cover} alt="" fill sizes="(min-width:768px) 70vw,100vw" className="object-contain opacity-50"/><span className="relative border border-bone bg-ink px-5 py-4 text-xs tracking-wide2">▶ LOAD VIDEO</span></button>}</div><div className="mt-3 flex flex-wrap items-center gap-4 text-xs"><a href={url} target="_blank" rel="noopener noreferrer" className="underline">Watch on YouTube ↗</a>{open&&<button onClick={()=>setOpen(false)} type="button" className="underline">Close player</button>}</div></section>;
}
