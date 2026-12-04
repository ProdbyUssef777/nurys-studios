import Image from 'next/image';
import Link from 'next/link';
import {journalCategoryLabels,type JournalEntry} from '@/data/journal';
export default function EditorialGrid({entries}:{entries:JournalEntry[]}){
 return <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{entries.map((entry,i)=><article key={entry.slug} className={'group min-w-0 border-b border-line pb-6 '+(i===0?'lg:col-span-2':'')}><Link href={'/journal/'+entry.slug} className="block"><div className="relative aspect-[4/3] overflow-hidden bg-void"><Image src={entry.image} alt={entry.title} fill sizes={i===0?'(min-width:1024px) 66vw,(min-width:640px) 50vw,100vw':'(min-width:1024px) 33vw,(min-width:640px) 50vw,100vw'} className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"/></div><p className="nurys-label mt-4 text-smoke">{journalCategoryLabels[entry.category]} / {entry.date}</p><h2 className="mt-3 break-words font-display text-2xl font-bold">{entry.title}</h2><p className="mt-3 line-clamp-3 whitespace-pre-line text-sm leading-relaxed text-smoke">{entry.excerpt}</p><span className="mt-5 inline-block text-xs underline">READ STORY ↗</span></Link></article>)}</div>;
}

