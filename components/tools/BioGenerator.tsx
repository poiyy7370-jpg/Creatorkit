"use client";
import { useState } from "react";
import CopyButton from "./CopyButton";
const styles:Record<string,((n:string,k:string,cta:string)=>string)[]> = {
 Professional:[(n,k,c)=>`${n?n+" | ":""}${k} professional\nPractical insights and useful updates\n${c}`,(n,k,c)=>`Helping people with ${k}\nClear ideas • Useful resources\n${c}`],
 Business:[(n,k,c)=>`${n||"Our team"} | ${k}\nWhat we offer: quality and service\n${c}`,(n,k,c)=>`${k}, made simple\nQuestions and enquiries welcome\n${c}`],
 Creator:[(n,k,c)=>`${n?n+" • ":""}${k} creator ✨\nSharing projects and ideas\n${c}`,(n,k,c)=>`Creating content about ${k}\nNew posts and useful tips\n${c}`],
 Funny:[(n,k,c)=>`${n?n+" | ":""}Part-time ${k} expert, full-time learner 😅\n${c}`,(n,k,c)=>`Powered by curiosity and ${k}\n${c}`],
 Personal:[(n,k,c)=>`${n?n+". ":""}Interested in ${k} and learning new things\n${c}`,(n,k,c)=>`Here for ${k}, good ideas and good people 👋\n${c}`]
};
export default function BioGenerator(){
 const [style,setStyle]=useState("Creator");const [niche,setNiche]=useState("");const [name,setName]=useState("");const [cta,setCta]=useState("DM for details");const [out,setOut]=useState<string[]>([]);const [err,setErr]=useState("");
 const go=()=>{const k=niche.trim();if(k.length<2){setErr("Enter your niche, interest or business type.");setOut([]);return;}const all=styles[style].map(f=>f(name.trim(),k,cta.trim())).map(b=>b.split("\n").map(line=>line.slice(0,150)).join("\n")).filter(b=>b.length<=150);setOut(all);setErr(all.length?"":"Shorten your details and try again.");};
 return <div className="space-y-3">
  <label className="block text-sm font-medium">Bio style<select className="input mt-1" value={style} onChange={e=>setStyle(e.target.value)}>{Object.keys(styles).map(s=><option key={s}>{s}</option>)}</select></label>
  <label className="block text-sm font-medium">Niche or interest<input className="input mt-1" value={niche} onChange={e=>setNiche(e.target.value)} placeholder="travel photography"/></label>
  <label className="block text-sm font-medium">Name or brand (optional)<input className="input mt-1" value={name} onChange={e=>setName(e.target.value)}/></label>
  <label className="block text-sm font-medium">Call to action<input className="input mt-1" maxLength={45} value={cta} onChange={e=>setCta(e.target.value)} placeholder="Follow for updates"/></label>
  <button className="btn" onClick={go}>Generate bio options</button>{err&&<p role="alert" className="text-sm text-red-600">{err}</p>}
  <ul className="space-y-2">{out.map(b=><li key={b} className="flex items-start justify-between gap-3 rounded-lg border p-3 text-sm dark:border-slate-800"><span className="whitespace-pre-line">{b}<span className="block text-xs text-slate-400">{b.length}/150 characters</span></span><CopyButton text={b}/></li>)}</ul>
  <p className="text-xs text-slate-500">Instagram's bio limit is commonly 150 characters. Check the current platform limit before saving.</p>
 </div>;
}
