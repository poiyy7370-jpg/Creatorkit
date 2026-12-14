"use client";
import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
const limits: [string, number][] = [["YouTube title",100],["YouTube description",5000],["Instagram caption",2200],["Instagram bio",150],["X post",280],["TikTok caption",2200]];
export default function CharacterCounter() {
  const [t,setT]=useState(""); const [spaces,setSpaces]=useState(true);
  const count=useMemo(()=>spaces?t.length:Array.from(t.replace(/\s/gu,"")).length,[t,spaces]);
  const words=t.trim()?t.trim().split(/\s+/u).length:0;
  return <div>
    <p className="mb-2 text-sm">Check your text length against common platform limits.</p>
    <textarea className="input h-40" value={t} onChange={e=>setT(e.target.value)} aria-label="Text to count" placeholder="Type or paste text..." />
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={spaces} onChange={e=>setSpaces(e.target.checked)}/> Count spaces</label>
      <span className="text-sm font-semibold">{count.toLocaleString()} characters · {words} words</span>
    </div>
    <ul className="mt-4 space-y-3">{limits.map(([n,l])=>{const ratio=count/l,over=ratio>1;return <li key={n} className="text-sm"><div className="mb-1 flex justify-between gap-2"><span>{n}</span><span className={over?"font-semibold text-red-600":"tabular-nums"}>{count}/{l}{over? ` (${count-l} over)`:""}</span></div><div className="h-2 rounded bg-slate-200 dark:bg-slate-800"><div className={`h-2 rounded ${over?"bg-red-500":"bg-brand"}`} style={{width:`${Math.min(100,ratio*100)}%`}}/></div>{over&&<p className="mt-1 text-xs text-red-600">Shorten by at least {count-l} characters to fit this reference limit.</p>}</li>})}</ul>
    <div className="mt-4 flex gap-2"><CopyButton text={t}/><button className="btn-ghost" onClick={()=>setT("")} disabled={!t}>Clear</button></div>
    <p className="mt-3 text-xs text-slate-500">Platform limits can change and may vary by content type or account. Verify the current limit before publishing.</p>
  </div>;
}
