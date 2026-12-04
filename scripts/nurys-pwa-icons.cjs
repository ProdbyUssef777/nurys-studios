const sharp=require('sharp');
const fs=require('node:fs');
(async()=>{for(const size of [192,512]){const logo=await sharp('public/img/brand/logo-white.png').resize(Math.round(size*.72),Math.round(size*.72),{fit:'contain',background:'#0a0a0a'}).flatten({background:'#0a0a0a'}).png().toBuffer();await sharp({create:{width:size,height:size,channels:3,background:'#0a0a0a'}}).composite([{input:logo,gravity:'center'}]).png().toFile('public/pwa-'+size+'.png');}fs.copyFileSync('public/pwa-192.png','app/apple-icon.png');console.log('PWA icons created using existing NURYS logo.');})().catch(e=>{console.error(e);process.exitCode=1;});

