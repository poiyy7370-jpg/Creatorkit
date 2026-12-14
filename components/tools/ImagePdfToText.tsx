"use client";

import { useRef, useState } from "react";

declare global {
  interface Window {
    Tesseract?: any;
    pdfjsLib?: any;
  }
}

function loadScript(src: string, test: () => boolean) {
  return new Promise<void>((resolve, reject) => {
    if (test()) return resolve();
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    const script = existing ?? document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => test() ? resolve() : reject(new Error("Library failed to initialize."));
    script.onerror = () => reject(new Error("Could not load the conversion library. Check your internet connection and try again."));
    if (!existing) document.head.appendChild(script);
  });
}

export default function ImagePdfToText() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [language, setLanguage] = useState("eng");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);

  async function extract() {
    if (!file) return;
    setBusy(true); setText(""); setProgress(0); setStatus("Loading OCR engine…");
    let worker: any;
    try {
      await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js", () => !!window.Tesseract);
      const Tesseract = window.Tesseract!;
      worker = await Tesseract.createWorker(language, 1, {
        logger: (m: any) => {
          if (m.status) setStatus(m.status === "recognizing text" ? "Recognizing text…" : m.status);
          if (m.progress != null) setProgress(Math.round(m.progress * 100));
        },
      });
      const pages: string[] = [];
      if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", () => !!window.pdfjsLib);
        const pdfjs = window.pdfjsLib!;
        pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        const data = new Uint8Array(await file.arrayBuffer());
        const pdf = await pdfjs.getDocument({ data }).promise;
        for (let n = 1; n <= pdf.numPages; n++) {
          setStatus(`Preparing PDF page ${n} of ${pdf.numPages}…`);
          const page = await pdf.getPage(n);
          const viewport = page.getViewport({ scale: 2.2 });
          const canvas = document.createElement("canvas");
          canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
          await page.render({ canvasContext: canvas.getContext("2d", { willReadFrequently: true }), viewport }).promise;
          const result = await worker.recognize(canvas);
          pages.push(result.data.text.trim());
          setProgress(Math.round((n / pdf.numPages) * 100));
        }
      } else {
        const result = await worker.recognize(file);
        pages.push(result.data.text.trim());
        setProgress(100);
      }
      setText(pages.map((p, i) => pages.length > 1 ? `--- Page ${i + 1} ---\n${p}` : p).join("\n\n"));
      setStatus("Text extraction complete.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try another file.");
    } finally {
      if (worker) await worker.terminate().catch(() => undefined);
      setBusy(false);
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "creatorkit-extracted-text.txt"; a.click(); URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5 rounded-2xl border border-slate-700 bg-slate-900/70 p-5 sm:p-7">
      <div className="rounded-xl border-2 border-dashed border-amber-400/40 bg-slate-950/70 p-7 text-center">
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp,image/bmp,application/pdf,.pdf" className="sr-only" onChange={(e) => { setFile(e.target.files?.[0] ?? null); setText(""); setStatus(""); setProgress(0); }} />
        <div className="text-4xl">📄</div>
        <p className="mt-3 font-semibold text-white">Choose an image or PDF file</p>
        <p className="mt-1 text-sm text-slate-400">JPG, PNG, WebP, BMP or PDF</p>
        <button type="button" onClick={() => inputRef.current?.click()} className="mt-4 rounded-xl bg-amber-400 px-5 py-2.5 font-bold text-slate-950 hover:bg-amber-300">Select file</button>
        {file && <p className="mt-3 break-all text-sm text-amber-300">{file.name} · {(file.size / 1024 / 1024).toFixed(2)} MB</p>}
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <label className="block text-sm font-medium text-slate-300">Text language
          <select value={language} onChange={(e) => setLanguage(e.target.value)} disabled={busy} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white">
            <option value="eng">English</option><option value="urd">Urdu</option><option value="ara">Arabic</option><option value="eng+urd">English + Urdu</option>
          </select>
        </label>
        <button type="button" disabled={!file || busy} onClick={extract} className="rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40">{busy ? "Extracting…" : "Extract text"}</button>
      </div>
      {busy && <div aria-live="polite"><div className="mb-2 flex justify-between text-sm text-slate-300"><span>{status}</span><span>{progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-amber-400 transition-all" style={{ width: `${progress}%` }} /></div></div>}
      {!busy && status && <p role="status" className="text-sm text-amber-300">{status}</p>}
      <label className="block text-sm font-medium text-slate-300">Extracted text
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={12} placeholder="Your extracted text will appear here. You can edit it before copying or downloading." className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm leading-6 text-white placeholder:text-slate-600" />
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={!text.trim()} onClick={() => navigator.clipboard.writeText(text)} className="rounded-lg border border-amber-400/50 px-4 py-2 text-sm font-semibold text-amber-300 disabled:opacity-40">Copy text</button>
        <button type="button" disabled={!text.trim()} onClick={download} className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 disabled:opacity-40">Download TXT</button>
        <button type="button" onClick={() => { setFile(null); setText(""); setStatus(""); setProgress(0); if (inputRef.current) inputRef.current.value = ""; }} className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300">Clear</button>
      </div>
      <p className="text-xs leading-5 text-slate-500">OCR runs in your browser. Clear, high-resolution scans usually produce better results. Handwriting, blurry pages and complex layouts may need manual correction. The first language download requires an internet connection.</p>
    </div>
  );
}
