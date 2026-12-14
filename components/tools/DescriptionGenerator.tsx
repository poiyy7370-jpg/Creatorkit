"use client";
import { useState } from "react";
import CopyButton from "./CopyButton";
const tag=(s:string)=>"#"+s.toLowerCase().replace(/[^a-z0-9]/g,"");
export default function DescriptionGenerator(){
 const [topic,setTopic]=useState("");const [kw,setKw]=useState("");const [details,setDetails]=useState("");const [channel,setChannel]=useState("");const [cta,setCta]=useState("Subscribe for more videos");const [links,setLinks]=useState("");const [out,setOut]=useState("");const [err,setErr]=useState("");
 const go=()=>{const t=topic.trim();const keys=kw.split(",").map(s=>s.trim()).filter(Boolean);if(t.length<3){setErr("Enter a video topic (at least 3 characters).");setOut("");return;}setErr("");const tags=[...new Set([t,...keys].map(tag).filter(x=>x.length>1))].slice(0,5).join(" ");const parts=[t,details.trim(),keys.length?`In this video: ${keys.join(" • ")}.`:"",cta.trim()+(channel.trim()?` — ${channel.trim()}`:""),links.trim()?`Useful links:\n${links.trim()}`:"",tags].filter(Boolean);const draft=parts.join("\n\n");setOut(draft.slice(0,5000));};
 return <div className="space-y-3">
  <label className="block text-sm font-medium">Video topic<input className="input mt-1" value={topic} onChange={e=>setTopic(e.target.value)} placeholder="What is your video about?"/></label>
  <label className="block text-sm font-medium">Keywords (comma separated)<input className="input mt-1" value={kw} onChange={e=>setKw(e.target.value)} placeholder="beginner guide, editing tips"/></label>
  <label className="block text-sm font-medium">Video details<textarea className="input mt-1 h-24" value={details} onChange={e=>setDetails(e.target.value)} placeholder="Summarize what viewers will actually learn..."/></label>
  <label className="block text-sm font-medium">Call to action<input className="input mt-1" value={cta} onChange={e=>setCta(e.target.value)}/></label>
  <label className="block text-sm font-medium">Channel name (optional)<input className="input mt-1" value={channel} onChange={e=>setChannel(e.target.value)}/></label>
  <label className="block text-sm font-medium">Your links (optional)<textarea className="input mt-1 h-20" value={links} onChange={e=>setLinks(e.target.value)} placeholder="Add only links you own or recommend"/></label>
  <button className="btn" onClick={go}>Build description</button>{err&&<p role="alert" className="text-sm text-red-600">{err}</p>}
  {out&&<div><pre className="whitespace-pre-wrap break-words rounded-lg border p-3 text-sm dark:border-slate-800">{out}</pre><div className="mt-2 flex items-center gap-3"><CopyButton text={out}/><span className="text-xs text-slate-500">{out.length}/5000 characters</span></div></div>}
  <p className="text-xs text-slate-500">Review every detail and link before publishing. The generator does not verify URLs or video claims.</p>
 </div>;
}
