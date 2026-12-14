"use client";
import { useState } from "react";
import CopyButton from "./CopyButton";
const cap=(s:string)=>s.replace(/\b\w/g,c=>c.toUpperCase());
export default function TitleGenerator(){
 const [topic,setTopic]=useState("");const [keyword,setKeyword]=useState("");const [tone,setTone]=useState("Helpful");const [out,setOut]=useState<string[]>([]);const [err,setErr]=useState("");
 const go=()=>{const t=topic.trim();if(t.length<3){setErr("Enter a topic of at least 3 characters.");setOut([]);return;}setErr("");const k=keyword.trim();const subject=k? t+" ("+k+")":t;const ideas=tone==="Curious"?[`What Most People Miss About ${subject}`,`Is ${subject} Worth It? Here's What to Know`,`I Looked Into ${subject} — Here's the Result`,`The Question Everyone Asks About ${subject}`]:tone==="Professional"?[`${cap(subject)}: A Practical Guide`,`Understanding ${subject}: Key Points Explained`,`A Step-by-Step Approach to ${subject}`,`${cap(subject)}: Best Practices and Common Mistakes`]:[`How to ${subject}: A Beginner-Friendly Guide`,`7 Practical ${cap(subject)} Tips to Try`,`${cap(subject)} Explained in Simple Terms`,`5 Common ${cap(subject)} Mistakes to Avoid`];setOut([...new Set([...ideas,`The Complete ${cap(t)} Checklist`,`Before You Try ${cap(t)}, Read This`,`What I Wish I Knew About ${subject}`,`A Simple Way to Get Started with ${subject}`])]);};
 return <div>
  <label className="mb-1 block text-sm font-medium">Video topic</label><input className="input" value={topic} onChange={e=>setTopic(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()} placeholder="e.g. editing videos on a phone"/>
  <label className="mt-3 block text-sm font-medium">Main keyword (optional)</label><input className="input mt-1" value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="e.g. beginner tutorial"/>
  <label className="mt-3 block text-sm font-medium">Title tone</label><select className="input mt-1" value={tone} onChange={e=>setTone(e.target.value)}><option>Helpful</option><option>Curious</option><option>Professional</option></select>
  <button className="btn mt-3" onClick={go}>Generate title ideas</button>{err&&<p role="alert" className="mt-3 text-sm text-red-600">{err}</p>}
  <ul className="mt-5 space-y-2">{out.map((o,i)=><li key={o} className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm dark:border-slate-800"><span><span className="mr-2 text-xs text-slate-400">{i+1}.</span>{o}<span className="block text-xs text-slate-400">{o.length} characters</span></span><CopyButton text={o}/></li>)}</ul>
  {out.length>0&&<p className="mt-3 text-xs text-slate-500">Ideas are templates, not performance predictions. Keep the final title accurate and within the platform's current limit.</p>}
 </div>;
}
