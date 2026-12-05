'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {useRouter} from 'next/navigation';
import {signMediaUpload} from '@/app/admin/media-actions';
const field='mt-1 w-full min-w-0 border border-line bg-ink p-3 text-sm text-bone';
const button='min-h-11 border border-bone px-4 py-3 text-xs tracking-wide2 hover:bg-bone hover:text-ink disabled:opacity-40';
const types=['image/jpeg','image/png','image/webp'];
function send(url:string,file:File,progress:(n:number)=>void):Promise<void>{return new Promise((resolve,reject)=>{
 const xhr=new XMLHttpRequest();xhr.open('PUT',url);xhr.setRequestHeader('Content-Type',file.type);xhr.timeout=180000;
 xhr.upload.onprogress=e=>{if(e.lengthComputable)progress(Math.round(e.loaded/e.total*100));};
 xhr.onload=()=>{if(xhr.status>=200&&xhr.status<300)resolve();else reject(Error(xhr.status===413?'Storage limit exceeded. Check the nurys-media bucket size.':'Storage rejected the upload ('+xhr.status+'). Check bucket size and permissions.'));};
 xhr.onerror=()=>reject(Error('Network error. Retry the upload.'));xhr.ontimeout=()=>reject(Error('Upload timed out. Retry on a stable connection.'));xhr.send(file);
});}
export default function AdminImageUpload({name,label,initial='',multiple=false,optional=false,library=false}:{name?:string;label:string;initial?:string;multiple?:boolean;optional?:boolean;library?:boolean}){
 const router=useRouter();const id=useId();const root=useRef<HTMLDivElement>(null);const fileRef=useRef<HTMLInputElement>(null);const busyRef=useRef(false);
 const [value,setValue]=useState(initial),[files,setFiles]=useState<File[]>([]),[approved,setApproved]=useState(false),[busy,setBusy]=useState(false),[progress,setProgress]=useState(0),[message,setMessage]=useState('');
 useEffect(()=>{const form=root.current?.closest('form');if(!form)return;const guard=(e:Event)=>{if(busyRef.current||files.length){e.preventDefault();e.stopImmediatePropagation();setMessage('Upload the selected images first, or clear the selection.');}};form.addEventListener('submit',guard,true);return()=>form.removeEventListener('submit',guard,true);},[files]);
 function clear(){setFiles([]);if(fileRef.current)fileRef.current.value='';}
 async function upload(){if(busyRef.current||!files.length||!approved)return;const selected=files.slice();if(selected.some(f=>!types.includes(f.type)||f.size<1||f.size>20*1024*1024)){setMessage('Only JPEG, PNG or WebP, maximum 20 MB per image.');return;}
 busyRef.current=true;setBusy(true);setProgress(0);setMessage('Authorizing upload…');let completed=0;try{for(const file of selected){const signed=await signMediaUpload({type:file.type,size:file.size,approved:true});if(!signed.ok)throw Error(signed.error);setMessage('Uploading '+file.name+'…');await send(signed.uploadUrl,file,p=>setProgress(Math.round((completed+p/100)/selected.length*100)));completed++;setValue(prev=>multiple?[...prev.split('\n').filter(Boolean),signed.publicUrl].join('\n'):signed.publicUrl);setFiles(selected.slice(completed));}clear();setMessage(library?'Upload complete. Public URL ready.':'Upload complete. Image attached — save the draft or publish when ready.');if(library)router.refresh();}catch(e){setMessage(e instanceof Error?e.message:'Upload failed. Try again.');}finally{busyRef.current=false;setBusy(false);}}
 const previews=value.split('\n').filter(v=>/^\/img\/[a-zA-Z0-9/_.-]+$/.test(v)||/^https:\/\/[^/]+\/storage\/v1\/object\/public\/nurys-media\/[a-zA-Z0-9_.-]+$/.test(v));
 return <div ref={root} className="min-w-0 border border-line p-3 sm:p-4"><p className="text-sm font-medium">{label}</p><p className="mt-1 text-xs text-smoke">JPEG / PNG / WebP · up to 20 MB each · original quality</p>{previews.length>0&&<div className="mt-3 flex flex-wrap gap-2">{previews.map((url,i)=><img key={url+i} src={url} alt={'Selected image '+(i+1)} loading="lazy" className="h-24 w-24 border border-line object-contain"/>)}</div>}
 <label htmlFor={id+'-file'} className="mt-4 block text-xs text-smoke">Choose {multiple?'images':'image'} from your device</label><input ref={fileRef} id={id+'-file'} type="file" accept="image/jpeg,image/png,image/webp" multiple={multiple} disabled={busy} className={field} onChange={e=>{setFiles(Array.from(e.target.files??[]));setMessage('');}}/>
 <label className="mt-3 flex items-start gap-2 text-xs"><input type="checkbox" checked={approved} disabled={busy} onChange={e=>setApproved(e.target.checked)}/> I approve public access. Anyone with the image URL can view it, even before publication.</label>
 <div className="mt-3 flex flex-wrap gap-2"><button type="button" className={button} disabled={busy||!files.length||!approved} onClick={upload}>{busy?'UPLOADING '+progress+'%':'UPLOAD '+(multiple?'IMAGES':'IMAGE')}</button>{files.length>0&&!busy&&<button type="button" className="border border-line px-3 py-2 text-xs" onClick={clear}>Clear selection</button>}</div>
 {busy&&<progress className="mt-3 w-full" value={progress} max={100} aria-label="Upload progress"/>}{message&&<p role="status" className="mt-2 break-words text-xs">{message}</p>}
 <label className="mt-4 block text-xs text-smoke">{library?'Uploaded public URL':multiple?'Gallery URLs (filled automatically; one per line)':'Image URL (filled automatically; existing paths also accepted)'}{multiple?<textarea name={name} rows={3} className={field} value={value} onChange={e=>setValue(e.target.value)} readOnly={busy||library} required={!optional&&!library}/>:<input name={name} className={field} value={value} onChange={e=>setValue(e.target.value)} readOnly={busy||library} required={!optional&&!library}/>}</label>
 {library&&value&&<button type="button" className="mt-2 text-xs underline" onClick={async()=>{try{await navigator.clipboard.writeText(value);setMessage('Link copied.');}catch{setMessage('Select the URL and copy it manually.');}}}>Copy URL</button>}
 </div>;
}
