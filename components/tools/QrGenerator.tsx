"use client";
import { useState } from "react";
import QRCode from "qrcode";
export default function QrGenerator() {
  const [text, setText] = useState(""); const [size, setSize] = useState(300); const [url, setUrl] = useState(""); const [err, setErr] = useState(""); const [dark,setDark]=useState("#111827"); const [light,setLight]=useState("#ffffff"); const [level,setLevel]=useState<"L"|"M"|"Q"|"H">("M");
  const go = async () => {
    const t = text.trim(); setErr("");
    if (!t) { setErr("Enter some text or a URL first."); setUrl(""); return; }
    if (t.length > 1000) { setErr("Text is too long for a reliable QR code. Keep it under 1000 characters."); return; }
    try { setUrl(await QRCode.toDataURL(t, { width: size, margin: 3, errorCorrectionLevel: level, color: { dark, light } })); }
    catch { setErr("Could not generate a QR code from that input."); setUrl(""); }
  };
  return (<div>
    <label htmlFor="q" className="mb-1 block text-sm font-medium">Text or URL</label>
    <textarea id="q" className="input h-24" value={text} onChange={e => { setText(e.target.value); setUrl(""); }} placeholder="https://example.com" />
    <label className="mt-3 block text-sm">Size: {size}px<input type="range" min={128} max={1024} step={32} value={size} onChange={e => { setSize(+e.target.value); setUrl(""); }} className="w-full" /></label>
    <div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="text-sm">Error correction<select className="input mt-1" value={level} onChange={e=>{setLevel(e.target.value as "L"|"M"|"Q"|"H");setUrl("");}}><option value="L">Low</option><option value="M">Medium</option><option value="Q">Quartile</option><option value="H">High (best for print)</option></select></label><label className="text-sm">Code color<input className="mt-2 block h-10 w-full" type="color" value={dark} onChange={e=>{setDark(e.target.value);setUrl("");}}/></label><label className="text-sm">Background<input className="mt-2 block h-10 w-full" type="color" value={light} onChange={e=>{setLight(e.target.value);setUrl("");}}/></label></div>\n    <button className="btn mt-3" onClick={go}>Generate QR code</button>
    {err && <p role="alert" className="mt-3 text-sm text-red-600">{err}</p>}
    {url && <div className="mt-5"><img src={url} alt="Generated QR code" width={Math.min(size, 320)} height={Math.min(size, 320)} className="rounded border bg-white" />
      <a className="btn mt-3" href={url} download="qr-code.png">Download PNG ({size}×{size})</a>
      <p className="mt-2 text-xs">Correction level: {level}. Test the code with your phone before printing or publishing it. Use strong contrast for reliable scanning.</p></div>}
  </div>);
}
