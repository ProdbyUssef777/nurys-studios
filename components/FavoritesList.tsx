'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {readFavorites} from './FavoriteButton';
import FavoriteButton from './FavoriteButton';
type Item={slug:string;title:string;artist:string;cover:string};
export default function FavoritesList({items}:{items:Item[]}){const [saved,setSaved]=useState<string[]>([]);const [ready,setReady]=useState(false);useEffect(()=>{const sync=()=>{setSaved(readFavorites());setReady(true);};sync();window.addEventListener('storage',sync);window.addEventListener('nurys:favorites',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('nurys:favorites',sync);};},[]);const list=items.filter(r=>saved.includes(r.slug));return <div className="mt-10">{!ready?<p role="status">Loading saved releases…</p>:!list.length?<p className="text-sm text-smoke">No saved public releases. <Link href="/music" className="underline">Explore music ↗</Link></p>:<div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">{list.map(r=><article key={r.slug} className="min-w-0"><Link href={'/music/'+r.slug}><div className="relative aspect-square bg-void"><Image src={r.cover} alt={r.title} fill sizes="(min-width:1024px) 25vw,50vw" className="object-contain"/></div><h2 className="mt-3 break-words font-display text-lg font-bold">{r.title}</h2><p className="break-words text-xs text-smoke">{r.artist}</p></Link><FavoriteButton slug={r.slug}/></article>)}</div>}</div>}

