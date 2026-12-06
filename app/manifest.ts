import type {MetadataRoute} from 'next';
export default function manifest():MetadataRoute.Manifest{return {name:'NURYS STUDIOS',short_name:'NURYS',description:'Independent record label and creative collective from Morocco.',start_url:'/',scope:'/',display:'standalone',background_color:'#0a0a0a',theme_color:'#0a0a0a',icons:[{src:'/pwa-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/pwa-512.png',sizes:'512x512',type:'image/png',purpose:'any'}]};}

