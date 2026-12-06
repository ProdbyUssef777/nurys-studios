import 'server-only';
import {cache} from 'react';
import {unstable_cache} from 'next/cache';
import {config,json} from './nurys-cms';
import {defaults,safeSettings} from './site-settings';
const readLive=unstable_cache(async()=>{const rows=await json<{data:unknown}[]>('/rest/v1/nurys_site_settings?slot=eq.live&select=data');return rows[0]?safeSettings(rows[0].data):defaults;},['nurys-site-settings-v1'],{revalidate:60,tags:['nurys-site-settings']});
export const getSiteSettings=cache(async()=>{if(!config())return defaults;try{return await readLive();}catch{return defaults;}});
