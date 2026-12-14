"use client";

import { useRef, useState } from "react";

declare global { interface Window { jspdf?: any; pdfjsLib?: any; } }

function loadScript(src: string, test: () => boolean) {
  return new Promise<void>((resolve, reject) => {
    if (test()) return resolve();
    const found = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    const script = found ?? document.createElement("script");
    script.src = src; script.async = true;
    script.onload = () => test() ? resolve() : reject(new Error("Conversion library did not initialize."));
    script.onerror = () => reject(new Error("Could not load the conversion library. Check your internet connection."));
    if (!found) document.head.appendChild(script);
  });
}

export default function ImagePdfConverter() {
  const imageInput = useRef<HTMLInputElement>(null);
  const pdfInput = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<File[]>([]);
  const [pdf, setPdf] = useState<File | null>(null);
  const [quality, setQuality] = useState("0.95");
  const [scale, setScale] = useState("2");
  const [format, setFormat] = useState("image/png");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [outputs, setOutputs] = useState<string[]>([]);

  async function imagesToPdf() {
    if (!images.length) return;
    setBusy(true); setStatus("Preparing PDF…"); setOutputs([]);
    try {
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", () => !!window.jspdf?.jsPDF);
      const { jsPDF } = window.jspdf;
      let doc: any = null;
      for (let i = 0; i < images.length; i++) {
        const file = images[i];
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error("Could not read an image.")); reader.readAsDataURL(file);
        });
        const img = await new Promise<HTMLImageElement>((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error("An image could not be decoded.")); image.src = dataUrl; });
        const width = img.naturalWidth, height = img.naturalHeight;
        const orientation = width >= height ? "landscape" : "portrait";
        if (!doc) doc = new jsPDF({ orientation, unit: "pt", format: [width, height], compress: true });
        else doc.addPage([width, height], orientation);
        const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext("2d"); if (!ctx) throw new Error("Canvas is unavailable.");
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, width, height); ctx.drawImage(img, 0, 0, width, height);
        const jpeg = canvas.toDataURL("image/jpeg", Number(quality));
        doc.addImage(jpeg, "JPEG", 0, 0, width, height, undefined, "FAST");
        setStatus(`Adding image ${i + 1} of ${images.length}…`);
      }
      doc.save("creatorkit-images.pdf"); setStatus("PDF created and downloaded.");
    } catch (e) { setStatus(e instanceof Error ? e.message : "PDF creation failed."); }
    finally { setBusy(false); }
  }

  async function pdfToImages() {
    if (!pdf) return;
    setBusy(true); setStatus("Loading PDF…"); setOutputs([]);
    try {
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", () => !!window.pdfjsLib);
      const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const doc = await lib.getDocument({ data: new Uint8Array(await pdf.arrayBuffer()) }).promise;
      const urls: string[] = [];
      for (let n = 1; n <= doc.numPages; n++) {
        setStatus(`Rendering page ${n} of ${doc.numPages}…`);
        const page = await doc.getPage(n); const viewport = page.getViewport({ scale: Number(scale) });
        const canvas = document.createElement("canvas"); canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext("2d", { alpha: false }); if (!ctx) throw new Error("Canvas is unavailable.");
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error("Could not export a PDF page.")), format, Number(quality)));
        urls.push(URL.createObjectURL(blob));
      }
      setOutputs(urls); setStatus(`${urls.length} page image(s) ready. Download each page below.`);
    } catch (e) { setStatus(e instanceof Error ? e.message : "PDF conversion failed."); }
    finally { setBusy(false); }
  }

  function clear() { outputs.forEach(URL.revokeObjectURL); setOutputs([]); setImages([]); setPdf(null); setStatus(""); if (imageInput.current) imageInput.current.value = ""; if (pdfInput.current) pdfInput.current.value = ""; }

  return (
    <div className="space-y-6 rounded-2xl border border-slate-700 bg-slate-900/70 p-5 sm:p-7">
      <section className="space-y-4">
        <div><h2 className="text-xl font-bold text-white">Images to PDF</h2><p className="mt-1 text-sm text-slate-400">Combine multiple images into one PDF. Original image dimensions are preserved on each page.</p></div>
        <input ref={imageInput} type="file" accept="image/*" multiple className="block w-full text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-amber-400 file:px-4 file:py-2 file:font-bold file:text-slate-950" onChange={(e) => { setImages(Array.from(e.target.files ?? [])); setStatus(""); }} />
        {images.length > 0 && <p className="text-sm text-amber-300">{images.length} image(s) selected · {images.map(f => f.name).join(", ")}</p>}
        <label className="block text-sm text-slate-300">Image quality: {Math.round(Number(quality) * 100)}%
          <input type="range" min="0.75" max="1" step="0.01" value={quality} onChange={e => setQuality(e.target.value)} className="mt-2 w-full accent-amber-400" />
        </label>
        <button type="button" disabled={!images.length || busy} onClick={imagesToPdf} className="rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 disabled:opacity-40">Convert images to PDF</button>
      </section>
      <div className="border-t border-slate-700" />
      <section className="space-y-4">
        <div><h2 className="text-xl font-bold text-white">PDF to Images</h2><p className="mt-1 text-sm text-slate-400">Render every PDF page as a high-resolution PNG or JPG image.</p></div>
        <input ref={pdfInput} type="file" accept="application/pdf,.pdf" className="block w-full text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-amber-400 file:px-4 file:py-2 file:font-bold file:text-slate-950" onChange={e => { setPdf(e.target.files?.[0] ?? null); setStatus(""); }} />
        {pdf && <p className="text-sm text-amber-300">{pdf.name} · {(pdf.size / 1024 / 1024).toFixed(2)} MB</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm text-slate-300">Resolution
            <select value={scale} onChange={e => setScale(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white"><option value="1.5">Standard (1.5×)</option><option value="2">High (2×)</option><option value="3">Very high (3×)</option><option value="4">Maximum (4×)</option></select>
          </label>
          <label className="text-sm text-slate-300">Output format
            <select value={format} onChange={e => setFormat(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white"><option value="image/png">PNG (lossless)</option><option value="image/jpeg">JPG (smaller file)</option></select>
          </label>
        </div>
        <button type="button" disabled={!pdf || busy} onClick={pdfToImages} className="rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 disabled:opacity-40">Convert PDF to images</button>
      </section>
      {status && <p role="status" aria-live="polite" className="rounded-lg bg-slate-950 p-3 text-sm text-amber-300">{busy ? "⏳ " : "ℹ️ "}{status}</p>}
      {outputs.length > 0 && <section className="space-y-3"><h3 className="font-semibold text-white">Converted pages</h3><div className="grid gap-4 sm:grid-cols-2">{outputs.map((url, i) => <div key={url} className="rounded-xl border border-slate-700 p-3"><img src={url} alt={`PDF page ${i + 1}`} className="max-h-72 w-full rounded-lg bg-white object-contain" /><a href={url} download={`pdf-page-${i + 1}.${format === "image/png" ? "png" : "jpg"}`} className="mt-3 inline-flex rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950">Download page {i + 1}</a></div>)}</div></section>}
      <button type="button" onClick={clear} className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300">Clear files and results</button>
      <p className="text-xs leading-5 text-slate-500">Files are processed in your browser. Very large PDFs or high page resolutions may use substantial memory. Keep the browser tab open until conversion finishes.</p>
    </div>
  );
}
