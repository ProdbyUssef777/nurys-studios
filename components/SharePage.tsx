'use client';
import {useState} from 'react';
export default function SharePage(){const [message,setMessage]=useState('');async function share(){try{if(navigator.share){await navigator.share({title:document.title,url:location.href});return;}await navigator.clipboard.writeText(location.href);setMessage('Link copied.');}catch{setMessage('Copy the address from your browser to share.');}}return <div className="mt-4"><button type="button" onClick={share} className="border border-line px-4 py-3 text-xs tracking-wide2 hover:border-bone">SHARE PAGE</button><p className="mt-2 text-xs text-smoke" role="status">{message}</p></div>}

