'use client';
import {useEffect,useState} from 'react';
export default function MoroccoClock(){const [clock,setClock]=useState('');useEffect(()=>{const tick=()=>setClock(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()));tick();const timer=setInterval(tick,1000);return()=>clearInterval(timer);},[]);return <span className="tabular-nums">MOROCCO / {clock||'--:--'}</span>}

