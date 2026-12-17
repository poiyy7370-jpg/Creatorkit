"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

type Props = { slug: string };
type Output = { name: string; url: string; type: string };

const labels: Record<string, string> = {
  "social-media-post-maker": "Social Media Post Maker",
  "background-remover": "Background Remover",
  "photo-collage-maker": "Photo Collage Maker",
  "carousel-maker": "Carousel Maker",
  "watermark-maker": "Watermark Maker",
  "online-video-editor": "Online Video Editor",
  "auto-subtitle-generator": "Subtitle Generator",
  "video-frame-extractor": "Video Frame Extractor",
  "video-compressor": "Video Compressor",
  "audio-extractor": "Audio Extractor",
  "video-format-converter": "Video Format Converter",
  "ai-caption-generator": "AI Caption Generator",
  "video-script-generator": "Video Script Generator",
  "content-ideas-generator": "Content Ideas Generator",
  "youtube-tag-generator": "YouTube Tag Generator",
  "color-palette-generator": "Color Palette Generator",
  "font-pairing-tool": "Font Pairing Tool",
};

const fontPairs = [
  ["Georgia, serif", "Arial, sans-serif"],
  ["Arial, sans-serif", "Georgia, serif"],
  ["Trebuchet MS, sans-serif", "Arial, sans-serif"],
  ["Palatino Linotype, Book Antiqua, serif", "Verdana, sans-serif"],
  ["Arial Black, Arial, sans-serif", "Tahoma, sans-serif"],
  ["Courier New, monospace", "Arial, sans-serif"],
  ["Impact, sans-serif", "Georgia, serif"],
  ["Verdana, sans-serif", "Tahoma, sans-serif"],
];

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function canvasBlob(canvas: HTMLCanvasElement, type = "image/png", quality = 0.92) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Could not export the image.")), type, quality);
  });
}

function safeName(name: string) {
  return name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9-_]+/gi, "-").replace(/^-+|-+$/g, "") || "creatorkit-output";
}

export default function ToolSuite({ slug }: Props) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [text, setText] = useState("");
  const [extra, setExtra] = useState("");
  const [tone, setTone] = useState("Friendly");
  const [platform, setPlatform] = useState("Instagram");
  const [duration, setDuration] = useState("30");
  const [start, setStart] = useState("0");
  const [end, setEnd] = useState("15");
  const [quality, setQuality] = useState("30");
  const [format, setFormat] = useState("mp4");
  const [tolerance, setTolerance] = useState(42);
  const [watermark, setWatermark] = useState("© Your Brand");
  const [opacity, setOpacity] = useState(55);
  const [columns, setColumns] = useState("2");
  const [gap, setGap] = useState("12");
  const [seedColor, setSeedColor] = useState("#6d5dfc");
  const [palette, setPalette] = useState<string[]>([]);
  const [captions, setCaptions] = useState<string[]>([]);
  const [outputs, setOutputs] = useState<Output[]>([]);
  const [resultText, setResultText] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [fontSample, setFontSample] = useState("Make something worth sharing.");
  const [selectedPair, setSelectedPair] = useState(0);
  const ffmpegRef = useRef<FFmpeg | null>(null);
  const imageUrlRef = useRef<string>("");

  useEffect(() => () => {
    if (imageUrlRef.current) URL.revokeObjectURL(imageUrlRef.current);
    outputs.forEach((item) => URL.revokeObjectURL(item.url));
  }, [outputs]);

  const setImage = (file: File | null) => {
    setError("");
    setStatus("");
    setOutputs([]);
    if (imageUrlRef.current) URL.revokeObjectURL(imageUrlRef.current);
    imageUrlRef.current = "";
    setImageFile(file);
    if (file) {
      const url = URL.createObjectURL(file);
      imageUrlRef.current = url;
      setPreview(url);
    } else {
      setPreview("");
    }
  };

  const setVideo = (file: File | null) => {
    setVideoFile(file);
    setError("");
    setStatus("");
    setOutputs([]);
    setProgress(0);
  };

  const loadFFmpeg = async () => {
    if (ffmpegRef.current?.loaded) return ffmpegRef.current;
    const ffmpeg = new FFmpeg();
    ffmpeg.on("progress", ({ progress: value }) => setProgress(Math.min(100, Math.round(value * 100))));
    setStatus("Loading the video processing engine. The first load may take a little while...");
    const base = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd";
    await ffmpeg.load({
      coreURL: await toBlobURL(base + "/ffmpeg-core.js", "text/javascript"),
      wasmURL: await toBlobURL(base + "/ffmpeg-core.wasm", "application/wasm"),
    });
    ffmpegRef.current = ffmpeg;
    return ffmpeg;
  };

  const processVideo = async () => {
    if (!videoFile) {
      setError("Choose a video file first.");
      return;
    }
    setBusy(true);
    setError("");
    setStatus("Preparing your video...");
    setProgress(0);
    setOutputs([]);
    try {
      const ffmpeg = await loadFFmpeg();
      await ffmpeg.writeFile("source-video", await fetchFile(videoFile));
      let args: string[] = [];
      let filename = "creatorkit-output.mp4";
      let mime = "video/mp4";
      if (slug === "online-video-editor") {
        const from = Math.max(0, Number(start) || 0);
        const to = Math.max(from, Number(end) || 0);
        if (to <= from) throw new Error("End time must be greater than start time.");
        args = ["-ss", String(from), "-i", "source-video", "-t", String(to - from), "-c:v", "libx264", "-preset", "ultrafast", "-crf", "25", "-c:a", "aac", "-movflags", "+faststart", "-y", filename];
      } else if (slug === "video-compressor") {
        args = ["-i", "source-video", "-c:v", "libx264", "-preset", "ultrafast", "-crf", quality, "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", "-y", filename];
      } else if (slug === "audio-extractor") {
        filename = "creatorkit-audio.wav";
        mime = "audio/wav";
        args = ["-i", "source-video", "-vn", "-c:a", "pcm_s16le", "-ar", "44100", "-ac", "2", "-y", filename];
      } else if (slug === "video-frame-extractor") {
        filename = "creatorkit-frame.jpg";
        mime = "image/jpeg";
        args = ["-ss", String(Math.max(0, Number(start) || 0)), "-i", "source-video", "-frames:v", "1", "-q:v", "2", "-y", filename];
      } else if (slug === "video-format-converter" && format === "gif") {
        filename = "creatorkit-animation.gif";
        mime = "image/gif";
        args = ["-i", "source-video", "-vf", "fps=12,scale=640:-1:flags=lanczos", "-loop", "0", "-y", filename];
      } else {
        args = ["-i", "source-video", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "25", "-c:a", "aac", "-movflags", "+faststart", "-y", filename];
      }
      setStatus("Processing your file in this browser...");
      const code = await ffmpeg.exec(args);
      if (code !== 0) throw new Error("The video processor could not complete this conversion. Try a shorter or different source file.");
      const data = await ffmpeg.readFile(filename);
      if (typeof data === "string") throw new Error("The processor returned an unexpected result.");
      const blob = new Blob([new Uint8Array(data).buffer as ArrayBuffer], { type: mime });
      const url = URL.createObjectURL(blob);
      setOutputs([{ name: filename, url, type: mime }]);
      setStatus("Your file is ready. Preview it and download the result.");
      setProgress(100);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Video processing failed. Try another file.");
      setStatus("");
    } finally {
      setBusy(false);
    }
  };

  const imageFromFile = async (file: File) => createImageBitmap(file);

  const makePost = async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const gradient = ctx.createLinearGradient(0, 0, 1080, 1080);
    gradient.addColorStop(0, "#17143d"); gradient.addColorStop(1, "#6d5dfc");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, 1080, 1080);
    if (imageFile) {
      const image = await imageFromFile(imageFile);
      const scale = Math.max(1080 / image.width, 1080 / image.height);
      const w = image.width * scale, h = image.height * scale;
      ctx.globalAlpha = 0.38; ctx.drawImage(image, (1080 - w) / 2, (1080 - h) / 2, w, h); ctx.globalAlpha = 1;
    }
    ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(60, 60, 960, 960);
    ctx.fillStyle = "#ffffff"; ctx.textAlign = "center";
    ctx.font = "bold 76px Arial"; ctx.textBaseline = "middle";
    const lines = (text || "Your headline goes here").split("\n").slice(0, 4);
    lines.forEach((line, i) => ctx.fillText(line.slice(0, 36), 540, 420 + i * 92, 850));
    ctx.font = "36px Arial"; ctx.fillStyle = "#f5eaff";
    ctx.fillText((extra || "Add your supporting message").slice(0, 75), 540, 820, 850);
    ctx.font = "bold 24px Arial"; ctx.fillStyle = "#facc15";
    ctx.fillText("CREATORKIT", 540, 970);
    saveBlob(await canvasBlob(canvas), "creatorkit-social-post.png");
    setStatus("Your square social post has been exported as PNG.");
  };

  const makeWatermark = async () => {
    if (!imageFile) throw new Error("Choose an image first.");
    const image = await imageFromFile(imageFile);
    const canvas = document.createElement("canvas");
    canvas.width = image.width; canvas.height = image.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not available in this browser.");
    ctx.drawImage(image, 0, 0);
    ctx.globalAlpha = opacity / 100;
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold " + Math.max(18, Math.round(canvas.width / 24)) + "px Arial";
    ctx.textAlign = "right"; ctx.textBaseline = "bottom";
    ctx.shadowColor = "rgba(0,0,0,.7)"; ctx.shadowBlur = 5;
    ctx.fillText(watermark || "© Your Brand", canvas.width - 24, canvas.height - 24, canvas.width - 48);
    ctx.globalAlpha = 1;
    saveBlob(await canvasBlob(canvas), "creatorkit-watermarked.png");
    setStatus("Watermarked image downloaded.");
  };

  const removePlainBackground = async () => {
    if (!imageFile) throw new Error("Choose an image first.");
    const image = await imageFromFile(imageFile);
    const canvas = document.createElement("canvas");
    canvas.width = image.width; canvas.height = image.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas is not available.");
    ctx.drawImage(image, 0, 0);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = pixels.data;
    const r = d[0], g = d[1], b = d[2];
    for (let i = 0; i < d.length; i += 4) {
      const distance = Math.sqrt((d[i] - r) ** 2 + (d[i + 1] - g) ** 2 + (d[i + 2] - b) ** 2);
      if (distance <= tolerance * 2.8) d[i + 3] = 0;
    }
    ctx.putImageData(pixels, 0, 0);
    saveBlob(await canvasBlob(canvas), "creatorkit-transparent-background.png");
    setStatus("Background pixels similar to the top-left corner have been made transparent. Review the edges.");
  };

  const makeCollage = async () => {
    if (imageFiles.length < 2) throw new Error("Choose at least two images.");
    const cols = Number(columns);
    const cell = 520, spacing = Number(gap);
    const rows = Math.ceil(imageFiles.length / cols);
    const canvas = document.createElement("canvas");
    canvas.width = cols * cell + (cols + 1) * spacing;
    canvas.height = rows * cell + (rows + 1) * spacing;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not available.");
    ctx.fillStyle = "#111827"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < imageFiles.length; i++) {
      const img = await imageFromFile(imageFiles[i]);
      const x = spacing + (i % cols) * (cell + spacing);
      const y = spacing + Math.floor(i / cols) * (cell + spacing);
      const scale = Math.max(cell / img.width, cell / img.height);
      const w = img.width * scale, h = img.height * scale;
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, cell, cell); ctx.clip();
      ctx.drawImage(img, x + (cell - w) / 2, y + (cell - h) / 2, w, h); ctx.restore();
    }
    saveBlob(await canvasBlob(canvas), "creatorkit-photo-collage.png");
    setStatus("Your photo collage is ready.");
  };

  const makeCarousel = async () => {
    if (!imageFiles.length) throw new Error("Choose at least one image.");
    const lines = extra.split("\n");
    for (let i = 0; i < imageFiles.length; i++) {
      const img = await imageFromFile(imageFiles[i]);
      const canvas = document.createElement("canvas");
      canvas.width = 1080; canvas.height = 1080;
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;
      const scale = Math.max(1080 / img.width, 1080 / img.height);
      const w = img.width * scale, h = img.height * scale;
      ctx.drawImage(img, (1080 - w) / 2, (1080 - h) / 2, w, h);
      ctx.fillStyle = "rgba(0,0,0,.48)"; ctx.fillRect(0, 790, 1080, 290);
      ctx.fillStyle = "#fff"; ctx.font = "bold 46px Arial"; ctx.textAlign = "center";
      ctx.fillText((lines[i] || "Slide " + (i + 1)).slice(0, 48), 540, 930, 960);
      ctx.fillStyle = "#facc15"; ctx.font = "24px Arial";
      ctx.fillText((i + 1) + " / " + imageFiles.length, 540, 1020);
      saveBlob(await canvasBlob(canvas), "carousel-slide-" + String(i + 1).padStart(2, "0") + ".png");
    }
    setStatus("Carousel slides downloaded individually in sequence.");
  };

  const generateCaptions = () => {
    const topic = text.trim();
    if (!topic) throw new Error("Enter your post topic first.");
    const ideas = [
      "A little reminder about " + topic + ": progress starts with one small step. What has your experience been?",
      "Let's talk about " + topic + ". Here are a few things worth keeping in mind — save this post for later.",
      "Behind every good result is a process. Today we're sharing a thought about " + topic + ".",
      "If you're exploring " + topic + ", start with the basics, stay consistent and learn as you go.",
      "One thing we learned about " + topic + ": keep it simple, useful and true to your goals."
    ];
    const tag = platform + " · " + tone + " tone";
    setResultText(ideas.map((item, i) => (i + 1) + ". " + item + "\n" + tag).join("\n\n"));
  };

  const generateIdeas = () => {
    const topic = text.trim();
    if (!topic) throw new Error("Enter a niche or topic first.");
    const formats = ["A beginner's guide to " + topic, "5 common mistakes people make with " + topic, "A step-by-step tutorial about " + topic, "Myths and facts about " + topic, "Tools and resources for " + topic, "A before-and-after story about " + topic, "Questions beginners ask about " + topic, "A checklist for getting started with " + topic, "Lessons learned while exploring " + topic, "A quick tip that makes " + topic + " easier", "Compare two approaches to " + topic, "Answer one frequently asked question about " + topic];
    setResultText(formats.map((item, i) => (i + 1) + ". " + item).join("\n"));
  };

  const generateTags = () => {
    const topic = text.trim();
    if (!topic) throw new Error("Enter a video topic first.");
    const words = topic.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1);
    const tags = Array.from(new Set([topic.toLowerCase(), ...words, words.join(" "), ...words.map((w) => w + " tips"), ...words.map((w) => "how to " + w), "beginner guide", "tutorial", "creator tips"])).slice(0, 25);
    setResultText(tags.join(", "));
  };

  const generateScript = () => {
    const topic = text.trim();
    if (!topic) throw new Error("Enter a video topic first.");
    const audience = extra.trim() || "viewers interested in this topic";
    setResultText("VIDEO SCRIPT DRAFT\n\nHOOK\n" + "Have you ever wanted to understand " + topic + "? In this video, we'll break it down clearly.\n\nINTRODUCTION\n" + "Welcome! This video is for " + audience + ". Today we're covering " + topic + " and why it matters.\n\nMAIN POINT 1 — THE BASICS\n" + "Start by explaining the core idea in simple language. Add a real example that your audience can verify.\n\nMAIN POINT 2 — PRACTICAL STEPS\n" + "Walk through the process one step at a time. Show the details on screen and explain common mistakes.\n\nMAIN POINT 3 — KEY TAKEAWAY\n" + "Summarize the most useful lesson and explain what viewers can try next.\n\nCLOSING\n" + "Thanks for watching. Invite viewers to share a relevant question or suggestion.\n\nEDITOR NOTE\n" + "This is a template draft. Add verified facts, personal examples and timestamps before recording.");
  };

  const generateSubtitleFile = () => {
    const raw = text.trim();
    if (!raw) throw new Error("Paste a transcript first. This tool times text; it does not transcribe speech.");
    const seconds = Math.max(1, Number(duration) || 30);
    const words = raw.split(/\s+/);
    const chunks: string[] = [];
    for (let i = 0; i < words.length; i += 8) chunks.push(words.slice(i, i + 8).join(" "));
    const fmt = (value: number) => {
      const ms = Math.floor((value % 1) * 1000);
      const total = Math.floor(value);
      const h = String(Math.floor(total / 3600)).padStart(2, "0");
      const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
      const s = String(total % 60).padStart(2, "0");
      return h + ":" + m + ":" + s + "," + String(ms).padStart(3, "0");
    };
    const block = chunks.map((chunk, i) => {
      const a = (seconds * i) / chunks.length;
      const b = (seconds * (i + 1)) / chunks.length;
      return (i + 1) + "\n" + fmt(a) + " --> " + fmt(b) + "\n" + chunk;
    }).join("\n\n");
    setResultText(block);
    setStatus("Timed subtitle draft created. Check every caption against your video before publishing.");
  };

  const makePalette = async () => {
    if (imageFile) {
      const img = await imageFromFile(imageFile);
      const canvas = document.createElement("canvas");
      canvas.width = 100; canvas.height = 100;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas is not available.");
      ctx.drawImage(img, 0, 0, 100, 100);
      const data = ctx.getImageData(0, 0, 100, 100).data;
      const found: string[] = [];
      for (let i = 0; i < 5; i++) {
        const p = (i * 1973 + 503) % 10000;
        const hex = [data[p * 4], data[p * 4 + 1], data[p * 4 + 2]].map((v) => v.toString(16).padStart(2, "0")).join("");
        found.push("#" + hex);
      }
      setPalette(found);
    } else {
      const hex = seedColor.replace("#", "");
      const n = parseInt(hex, 16);
      if (!/^[0-9a-fA-F]{6}$/.test(hex)) throw new Error("Choose a valid six-digit HEX color.");
      const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
      const toHex = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
      const colors = [0, 1, 2, 3, 4].map((i) => {
        const factor = [0.55, 0.78, 1, 1.18, 1.42][i];
        return "#" + toHex(r * factor) + toHex(g * factor) + toHex(b * factor);
      });
      setPalette(colors);
    }
    setStatus("Palette generated. Select a swatch to copy its HEX value.");
  };

  const runAction = async (action: () => Promise<void>) => {
    setError(""); setStatus("");
    try { await action(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "The tool could not complete this action."); }
  };

  const uploadImage = <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} className="block w-full text-sm text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-amber-400 file:px-4 file:py-2 file:font-bold file:text-slate-950" />;
  const uploadVideo = <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files?.[0] || null)} className="block w-full text-sm text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-amber-400 file:px-4 file:py-2 file:font-bold file:text-slate-950" />;
  const uploadMany = <input type="file" accept="image/*" multiple onChange={(e) => { setImageFiles(Array.from(e.target.files || []).slice(0, 10)); setError(""); }} className="block w-full text-sm text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-amber-400 file:px-4 file:py-2 file:font-bold file:text-slate-950" />;
  const button = (label: string, onClick: () => void, disabled = false) => <button type="button" onClick={onClick} disabled={disabled || busy} className="rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40">{busy ? "Please wait..." : label}</button>;
  const field = (label: string, value: string, onChange: (v: string) => void, placeholder = "") => <label className="block text-sm text-slate-300">{label}<input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-amber-400" /></label>;
  const textarea = (label: string, value: string, onChange: (v: string) => void, placeholder = "") => <label className="block text-sm text-slate-300">{label}<textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={5} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-amber-400" /></label>;
  const select = (label: string, value: string, onChange: (v: string) => void, options: string[]) => <label className="block text-sm text-slate-300">{label}<select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white">{options.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>;

  let content: ReactNode;
  if (slug === "social-media-post-maker") {
    content = <div className="space-y-4">{textarea("Post headline", text, setText, "Write a short headline...")}{field("Supporting text", extra, setExtra, "Add a short message")}{uploadImage}<p className="text-xs text-slate-500">Optional photo is blended behind the text. Export size: 1080 × 1080 pixels.</p>{button("Create and download post", () => runAction(makePost))}</div>;
  } else if (slug === "background-remover") {
    content = <div className="space-y-4">{uploadImage}{preview && <img src={preview} alt="Selected image preview" className="max-h-80 w-full rounded-xl bg-slate-950 object-contain" />}<label className="block text-sm text-slate-300">Color tolerance: {tolerance}<input type="range" min="5" max="90" value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} className="mt-2 w-full" /></label><p className="text-xs text-slate-500">This removes pixels similar to the top-left pixel of your image. It works best with plain, evenly colored backgrounds; it is not AI subject detection.</p>{button("Remove plain background", () => runAction(removePlainBackground), !imageFile)}</div>;
  } else if (slug === "photo-collage-maker") {
    content = <div className="space-y-4">{uploadMany}<p className="text-xs text-slate-500">Choose 2–10 images. Each image is cropped to fit a square cell.</p><div className="grid grid-cols-2 gap-3">{select("Grid columns", columns, setColumns, ["2", "3", "4"])}{select("Gap (pixels)", gap, setGap, ["0", "8", "12", "20", "32"])}</div><p className="text-sm text-slate-400">{imageFiles.length} image(s) selected.</p>{button("Create collage", () => runAction(makeCollage), imageFiles.length < 2)}</div>;
  } else if (slug === "carousel-maker") {
    content = <div className="space-y-4">{uploadMany}<p className="text-xs text-slate-500">Choose up to 10 images. Add one caption per line in the same order as your images.</p>{textarea("Slide captions (one per line)", extra, setExtra, "First slide headline\nSecond slide headline") }<p className="text-sm text-slate-400">{imageFiles.length} slide image(s) selected.</p>{button("Export carousel slides", () => runAction(makeCarousel), imageFiles.length < 1)}</div>;
  } else if (slug === "watermark-maker") {
    content = <div className="space-y-4">{uploadImage}{preview && <img src={preview} alt="Watermark source preview" className="max-h-72 w-full rounded-xl bg-slate-950 object-contain" />}{field("Watermark text", watermark, setWatermark)}<label className="block text-sm text-slate-300">Opacity: {opacity}%<input type="range" min="10" max="100" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="mt-2 w-full" /></label>{button("Add watermark and download", () => runAction(makeWatermark), !imageFile)}</div>;
  } else if (["online-video-editor", "video-frame-extractor", "video-compressor", "audio-extractor", "video-format-converter"].includes(slug)) {
    content = <div className="space-y-4">{uploadVideo}{videoFile && <p className="break-all rounded-lg bg-slate-950 p-3 text-sm text-slate-300">{videoFile.name} · {(videoFile.size / 1024 / 1024).toFixed(1)} MB</p>}{slug === "online-video-editor" && <div className="grid grid-cols-2 gap-3">{field("Start (seconds)", start, setStart)}{field("End (seconds)", end, setEnd)}</div>}{slug === "video-frame-extractor" && field("Frame timestamp (seconds)", start, setStart)}{slug === "video-compressor" && select("Quality / compression", quality, setQuality, [{v:"23",l:"Higher quality"},{v:"28",l:"Balanced"},{v:"32",l:"Smaller file"}].map((o) => o.v))}{slug === "video-format-converter" && select("Output format", format, setFormat, ["mp4", "gif"])}<p className="text-xs leading-5 text-slate-500">Video processing runs in your browser using FFmpeg WebAssembly. The first run downloads the processing engine. Large videos may use significant memory and battery.</p>{button(slug === "online-video-editor" ? "Trim and export MP4" : slug === "video-frame-extractor" ? "Extract frame" : slug === "video-compressor" ? "Compress video" : slug === "audio-extractor" ? "Extract WAV audio" : "Convert video", () => runAction(processVideo), !videoFile)}{busy && <div className="h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full bg-amber-400" style={{ width: progress + "%" }} /></div>}</div>;
  } else if (slug === "auto-subtitle-generator") {
    content = <div className="space-y-4">{textarea("Transcript", text, setText, "Paste the words spoken in your video...")}{field("Video duration (seconds)", duration, setDuration, "30")}<p className="text-xs text-slate-500">This tool creates timed SRT captions from a transcript you provide. It does not listen to or automatically transcribe audio.</p>{button("Create timed subtitles", () => runAction(async () => generateSubtitleFile()))}{resultText && <><textarea readOnly value={resultText} rows={9} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-slate-200" /><button type="button" onClick={() => saveBlob(new Blob([resultText], { type: "text/plain;charset=utf-8" }), "creatorkit-subtitles.srt")} className="rounded-lg border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-300">Download SRT</button></>}</div>;
  } else if (slug === "ai-caption-generator") {
    content = <div className="space-y-4">{field("Post topic", text, setText, "e.g. home gardening tips") }<div className="grid grid-cols-2 gap-3">{select("Platform", platform, setPlatform, ["Instagram", "Facebook", "TikTok", "LinkedIn"])}{select("Tone", tone, setTone, ["Friendly", "Professional", "Playful", "Inspirational"])}</div>{button("Generate caption ideas", () => runAction(async () => generateCaptions()))}{resultText && <textarea readOnly value={resultText} rows={9} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200" />}</div>;
  } else if (slug === "content-ideas-generator") {
    content = <div className="space-y-4">{field("Niche or topic", text, setText, "e.g. fitness, cooking, technology")}{button("Generate content ideas", () => runAction(async () => generateIdeas()))}{resultText && <textarea readOnly value={resultText} rows={10} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200" />}</div>;
  } else if (slug === "youtube-tag-generator") {
    content = <div className="space-y-4">{field("Video topic or keyword", text, setText, "e.g. beginner photography tutorial")}{button("Generate YouTube tags", () => runAction(async () => generateTags()))}{resultText && <><textarea readOnly value={resultText} rows={5} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200" /><button type="button" onClick={() => navigator.clipboard?.writeText(resultText)} className="rounded-lg border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-300">Copy tags</button><p className="text-xs text-slate-500">These are topic-based suggestions, not live search-volume or ranking data.</p></>}</div>;
  } else if (slug === "video-script-generator") {
    content = <div className="space-y-4">{field("Video topic", text, setText, "What is your video about?")}{field("Target audience", extra, setExtra, "e.g. new small business owners")}{button("Generate script outline", () => runAction(async () => generateScript()))}{resultText && <textarea readOnly value={resultText} rows={15} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200" />}</div>;
  } else if (slug === "color-palette-generator") {
    content = <div className="space-y-4">{uploadImage}<label className="block text-sm text-slate-300">Or choose a seed color<input type="color" value={seedColor} onChange={(e) => setSeedColor(e.target.value)} className="mt-2 block h-12 w-full rounded-lg border border-slate-700 bg-slate-950 p-1" /></label>{button("Generate color palette", () => runAction(makePalette))}{palette.length > 0 && <div className="grid grid-cols-5 gap-2">{palette.map((color) => <button key={color} type="button" onClick={() => navigator.clipboard?.writeText(color)} className="overflow-hidden rounded-lg border border-slate-700 text-center"><span className="block h-16" style={{ backgroundColor: color }} /><span className="block px-1 py-2 text-[10px] text-white">{color}</span></button>)}</div>}<p className="text-xs text-slate-500">Click a swatch to copy its HEX code.</p></div>;
  } else if (slug === "font-pairing-tool") {
    content = <div className="space-y-4">{field("Preview text", fontSample, setFontSample, "Type text to preview")}{fontPairs.map((pair, i) => <button key={pair.join("|")} type="button" onClick={() => setSelectedPair(i)} className={"block w-full rounded-xl border p-4 text-left " + (selectedPair === i ? "border-amber-400 bg-amber-400/10" : "border-slate-700 bg-slate-950")}><span className="block text-xs text-slate-500">PAIR {i + 1}</span><span className="mt-2 block text-2xl text-white" style={{ fontFamily: pair[0] }}>{fontSample || "Heading preview"}</span><span className="mt-2 block text-sm text-slate-300" style={{ fontFamily: pair[1] }}>A complementary body font preview for your design and website.</span><span className="mt-3 block text-xs text-amber-300">Heading: {pair[0]}<br />Body: {pair[1]}</span></button>)}</div>;
  } else {
    content = <p className="text-sm text-slate-400">This tool is not available.</p>;
  }

  return <div className="space-y-5 rounded-2xl border border-slate-700 bg-slate-900/70 p-4 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold text-white">{labels[slug] || "CreatorKit Tool"}</h2><span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">Free browser tool</span></div>
    {content}
    {status && <p role="status" aria-live="polite" className="rounded-lg bg-slate-950 p-3 text-sm text-emerald-300">{status}</p>}
    {error && <p role="alert" className="rounded-lg bg-red-950/40 p-3 text-sm text-red-300">{error}</p>}
    {outputs.map((item) => <div key={item.url} className="space-y-3 rounded-xl border border-slate-700 p-3"><p className="text-sm font-semibold text-white">{item.name}</p>{item.type.startsWith("video/") ? <video src={item.url} controls className="max-h-80 w-full rounded-lg bg-black" /> : item.type.startsWith("image/") ? <img src={item.url} alt="Processed output preview" className="max-h-80 w-full rounded-lg bg-slate-950 object-contain" /> : <audio src={item.url} controls className="w-full" />}<a href={item.url} download={item.name} className="inline-flex rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950">Download result</a></div>)}
  </div>;
}
