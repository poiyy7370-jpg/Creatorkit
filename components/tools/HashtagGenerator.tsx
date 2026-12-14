"use client";
import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
const clean=(s:string)=>s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(Boolean);
export default function HashtagGenerator(){
 const [topic,setTopic]=useState("");const [platform,setPlatform]=useState("Instagram");const [count,setCount]=useState(15);const [tags,setTags]=useState<string[]>([]);const [err,setErr]=useState("");
 const generate=()=>{const words=clean(topic);if(!words.length){setErr("Enter a topic or niche first.");setTags([]);return;}setErr("");const phrases=new Set<string>();const joined=words.join("");if(joined.length>1)phrases.add(joined);for(let i=0;i<words.length;i++){if(words[i].length>2)phrases.add(words[i]);if(i<words.length-1)phrases.add(words[i]+words[i+1]);}if(words.length>1){phrases.add(words.slice(0,2).join(""));phrases.add(words.slice(-2).join(""));}const suffixes=["tips","ideas","guide","inspiration","community","creator"];words.filter(w=>w.length>3).slice(0,3).forEach(w=>suffixes.slice(0,3).forEach(s=>phrases.add(w+s)));const platformTags=platform==="YouTube"?["youtubecreator","videocreator"]:platform==="TikTok"?["tiktokcreator","shortvideo"]:["instagramcreator","contentcreator"];platformTags.forEach(x=>phrases.add(x));setTags([...phrases].filter(x=>x.length>=3&&x.length<=30).slice(0,count).map(x=>"#"+x));};
 const output=useMemo(()=>tags.join(" "),[tags]);
 return <div>
  <label className="mb-1 block text-sm font-medium" htmlFor="topic">Topic or niche</label><input id="topic" className="input" value={topic} onChange={e=>setTopic(e.target.value)} onKeyDown={e=>e.key==="Enter"&&generate()} placeholder="e.g. home gardening for beginners"/>
  <div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="text-sm">Platform<select className="input mt-1" value={platform} onChange={e=>setPlatform(e.target.value)}><option>Instagram</option><option>TikTok</option><option>YouTube</option></select></label><label className="text-sm">Suggestions<select className="input mt-1" value={count} onChange={e=>setCount(Number(e.target.value))}><option value={10}>10 hashtags</option><option value={15}>15 hashtags</option><option value={25}>25 hashtags</option><option value={30}>30 hashtags</option></select></label></div>
  <button className="btn mt-3" onClick={generate}>Generate relevant ideas</button>{err&&<p role="alert" className="mt-3 text-sm text-red-600">{err}</p>}
  {tags.length>0&&<div className="mt-5"><div className="flex flex-wrap gap-2">{tags.map(tag=><span key={tag} className="rounded-full border px-3 py-1 text-sm">{tag}</span>)}</div><div className="mt-3 flex items-center gap-3"><CopyButton text={output}/><span className="text-xs text-slate-500">{tags.length} ideas generated from your topic.</span></div></div>}
  <p className="mt-3 text-xs text-slate-500">These are keyword-based ideas, not live trend data. Remove tags that do not accurately describe your post.</p>
 </div>;
}
