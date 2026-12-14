"use client";
import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
export default function WordCounter() {
  const [t, setT] = useState("");
  const [wpm, setWpm] = useState(225);
  const stats = useMemo(() => {
    const words = t.trim() ? t.trim().split(/\s+/u).length : 0;
    const sentences = (t.match(/[^.!?]+[.!?]+|[^.!?]+$/gu) ?? []).filter(s => s.trim()).length;
    const paragraphs = t.split(/\n\s*\n/u).filter(p => p.trim()).length;
    const letters = (t.match(/[\p{L}\p{N}]/gu) ?? []).length;
    return { words, sentences, paragraphs, letters, chars: t.length, noSpaces: t.replace(/\s/gu, "").length, reading: words ? Math.ceil(words / wpm) : 0, speaking: words ? Math.ceil(words / 130) : 0 };
  }, [t, wpm]);
  const rows: [string, number | string][] = [["Words",stats.words],["Characters",stats.chars],["Characters (no spaces)",stats.noSpaces],["Letters & numbers",stats.letters],["Sentences",stats.sentences],["Paragraphs",stats.paragraphs],["Reading time",stats.reading ? `~${stats.reading} min` : "0 min"],["Speaking time",stats.speaking ? `~${stats.speaking} min` : "0 min"]];
  return <div>
    <p className="mb-2 text-sm">Live text analysis. Counts update as you type or paste.</p>
    <textarea className="input h-56" value={t} onChange={e=>setT(e.target.value)} aria-label="Text to count" placeholder="Paste or type your text here..." />
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
      <label className="text-sm">Reading speed <select className="input ml-2 w-auto" value={wpm} onChange={e=>setWpm(Number(e.target.value))}><option value={150}>Slow (150 WPM)</option><option value={225}>Average (225 WPM)</option><option value={300}>Fast (300 WPM)</option></select></label>
      <span className="text-xs text-slate-500">{stats.chars.toLocaleString()} characters</span>
    </div>
    <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{rows.map(([k,v])=><div key={k} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800"><dt className="text-xs text-slate-500">{k}</dt><dd className="break-words text-xl font-bold">{v}</dd></div>)}</dl>
    <div className="mt-4 flex flex-wrap gap-2"><CopyButton text={t}/><button className="btn-ghost" onClick={()=>setT("")} disabled={!t}>Clear text</button></div>
    <p className="mt-3 text-xs text-slate-500">Reading and speaking times are estimates; actual speed varies by reader and content.</p>
  </div>;
}
