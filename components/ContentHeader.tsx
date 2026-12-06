import Link from 'next/link';
const tabs=[['TV','/tv'],['Vault','/vault'],['Mag','/mag'],['Lyrics','/lyrics']];
export default function ContentHeader({label,title,description,active}:{label:string;title:string;description:string;active:string}){
 return <header className="border-b border-line pb-8"><p className="nurys-label nurys-accent">NURYS / CONTENT UNIVERSE / {label}</p><h1 className="mt-5 font-display text-display-lg font-bold tracking-tightest">{title}</h1><p className="mt-4 max-w-xl text-sm leading-relaxed text-smoke sm:text-base">{description}</p><nav aria-label="Content universe" className="mt-7 flex flex-wrap gap-2">{tabs.map(([name,href])=><Link key={href} href={href} aria-current={active===href?'page':undefined} className={'min-h-11 border px-4 py-3 text-xs tracking-wide2 '+(active===href?'nurys-primary':'border-line hover:border-bone')}>{name.toUpperCase()}</Link>)}</nav></header>;
}

