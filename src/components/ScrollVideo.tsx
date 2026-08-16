import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { Github, Linkedin, FileText, Code } from "lucide-react";

const TOTAL_FRAMES = 251;

export function ScrollVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // ImageBitmap = GPU-resident, pre-decoded — drawImage is a near-instant texture blit
  const bitmapsRef = useRef<(ImageBitmap | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef(-1);
  const rafRef = useRef(0);
  const [isFirstFrameReady, setIsFirstFrameReady] = useState(false);

  const scrollMV = useMotionValue(0);
  // Phase 0 — Left: visible from start, fades out at 18-26%
  const introLeftOpacity = useTransform(scrollMV, [0, 0.18, 0.26], [1, 1, 0]);
  // Phase 0 — Right: fades IN on first scroll, then fades out with left
  const introRightOpacity = useTransform(scrollMV, [0, 0.10, 0.18, 0.26], [0, 1, 1, 0]);
  // Phase 1 — Head LEFT → text RIGHT: "Skilled in building…"
  const phase1Opacity = useTransform(scrollMV, [0.26, 0.34, 0.46, 0.54], [0, 1, 1, 0]);
  // Phase 2 — Head RIGHT → text LEFT: "Passionate about…"
  const phase2Opacity = useTransform(scrollMV, [0.54, 0.62, 0.72, 0.80], [0, 1, 1, 0]);
  // Phase 3 — End: "Resume." centered
  const phase3Opacity = useTransform(scrollMV, [0.80, 0.86, 0.93, 0.97], [0, 1, 1, 0]);
  const hintOpacity = useTransform(scrollMV, [0, 0.07], [1, 0]);

  // ── Draw ────────────────────────────────────────────────────────────────────
  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    const bitmap = bitmapsRef.current[index];
    if (!canvas || !bitmap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const cw = canvas.width / dpr;
    const ch = canvas.height / dpr;

    // Object-fit: cover — anchor near top so the robot face stays in frame
    const scale = Math.max(cw / bitmap.width, ch / bitmap.height);
    const dw = bitmap.width * scale;
    const dh = bitmap.height * scale;
    const dx = (cw - dw) / 2;
    // When scaled image is taller than canvas, center-crop hides the face (top of image).
    // Anchor to top instead — crop from the bottom (feet), keep face visible.
    const dy = dh > ch ? 0 : (ch - dh) / 2;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.drawImage(bitmap, dx, dy, dw, dh);
    currentFrameRef.current = index;
  }

  // ── Resize ──────────────────────────────────────────────────────────────────
  function resizeCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    // Use the canvas's actual rendered size so it matches the sticky area
    // (which is calc(100vh - 2cm), below the purple header strip)
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    if (currentFrameRef.current >= 0) drawFrame(currentFrameRef.current);
  }

  // ── Load frames as ImageBitmaps (off-thread decode, GPU-resident) ────────────
  useEffect(() => {
    let mounted = true;
    let loaded = 0;

    async function loadOne(i: number) {
      try {
        const res = await fetch(`/frame${i + 1}.png`);
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        if (!mounted) { bitmap.close(); return; }
        bitmapsRef.current[i] = bitmap;
        loaded++;
        if (i === 0) {
          setIsFirstFrameReady(true);
          requestAnimationFrame(() => drawFrame(0));
        }
      } catch {
        // network/parse error — skip frame
      }
    }

    async function loadAll() {
      // Stage 1: frame 0 alone — shows the page immediately
      await loadOne(0);

      // Stage 2: frames 1–49 concurrently (covers first ~16% of scroll)
      const early: Promise<void>[] = [];
      for (let i = 1; i < 50; i++) early.push(loadOne(i));
      await Promise.all(early);

      // Stage 3: remaining frames in batches of 20 (avoids flooding connections)
      for (let start = 50; start < TOTAL_FRAMES; start += 20) {
        if (!mounted) break;
        const batch: Promise<void>[] = [];
        for (let i = start; i < Math.min(start + 20, TOTAL_FRAMES); i++) {
          batch.push(loadOne(i));
        }
        await Promise.all(batch);
      }
    }

    loadAll();

    return () => {
      mounted = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // ── Canvas resize ────────────────────────────────────────────────────────────
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  // ── Scroll → frame ──────────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const maxScroll = rect.height - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolled / maxScroll));

      scrollMV.set(progress);

      const target = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));
      if (target === currentFrameRef.current) return;

      // Find nearest loaded bitmap at or below target
      let idx = target;
      while (idx > 0 && !bitmapsRef.current[idx]) idx--;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(idx));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollMV]);

  return (
    <div ref={containerRef} style={{ height: "600vh" }} className="relative">
      <div
        className="hero-stage sticky w-full overflow-hidden"
        style={{ top: "2cm" }}
      >

        {/* ── Loading overlay ─────────────────────────────────────────────── */}
        {!isFirstFrameReady && (
          <div className="absolute inset-0 z-30 bg-neutral-950 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="w-3 h-3 rounded-full bg-purple-500"
            />
          </div>
        )}

        {/* ── Canvas ──────────────────────────────────────────────────────── */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: "block" }}
        />

        {/* ── Cinematic gradients ──────────────────────────────────────────── */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
        </div>

        {/* ── Text overlay — 4-phase sequence responding to head position ─── */}
        <div className="pointer-events-none absolute inset-0 z-20">

          {/* ── LEFT panel ─────────────────────────────────────────────────── */}
          <div className="absolute left-4 sm:left-10 md:left-16 inset-y-0 flex items-end sm:items-center pb-28 sm:pb-0 w-[85vw] sm:w-[340px]">

            {/* Phase 0 intro — "Hello, I'm / Rutuja Nalawade" — visible from start */}
            <motion.div
              style={{ opacity: introLeftOpacity }}
              className="absolute flex flex-col gap-3"
            >
              <span className="text-xs tracking-[0.5em] text-purple-400/80 uppercase font-light">
                Hello, I'm
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-[0_2px_24px_rgba(0,0,0,0.9)]">
                Rutuja<br />Nalawade
              </h1>
            </motion.div>

            {/* Phase 1 — "Skilled in building…" */}
            <motion.p
              style={{ opacity: phase1Opacity }}
              className="absolute text-sm sm:text-xl md:text-2xl text-zinc-100 leading-relaxed font-light drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
            >
              Skilled in building end-to-end web applications using{" "}
              <span className="text-purple-300 font-semibold">
                React.js, TypeScript, Node.js, Express.js, and MongoDB.
              </span>
            </motion.p>

            {/* Phase 3 — About Me heading + action buttons */}
            <motion.div
              style={{ opacity: phase3Opacity }}
              className="absolute flex flex-col gap-3 pointer-events-auto"
            >
              <span className="text-xs tracking-[0.5em] text-purple-400/80 uppercase font-light pointer-events-none">
                Who I Am
              </span>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-[0_2px_24px_rgba(0,0,0,0.9)] pointer-events-none">
                About<br />Me
              </h2>
              <div className="flex flex-wrap gap-2 sm:gap-3 mt-4">
                <a
                  href="#"
                  className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-full font-semibold text-sm transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                  <FileText size={16} /> Resume
                </a>
                <button
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/10 border border-white/20 hover:bg-white/20 text-white rounded-full font-semibold text-sm transition-all"
                >
                  <Code size={16} /> View Projects
                </button>
                <a
                  href="https://github.com/rutujaa10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-purple-500/20 hover:border-purple-500/40 hover:text-purple-400 transition-all"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/rutujanalawade10/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-purple-500/20 hover:border-purple-500/40 hover:text-purple-400 transition-all"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </motion.div>

          </div>

          {/* ── RIGHT panel ────────────────────────────────────────────────── */}
          <div className="absolute right-4 sm:right-10 md:right-16 inset-y-0 flex items-end sm:items-center pb-28 sm:pb-0 w-[85vw] sm:w-[340px] justify-end">

            {/* Phase 0 intro — role taglines — fades in on first scroll */}
            <motion.div
              style={{ opacity: introRightOpacity }}
              className="absolute flex flex-col items-end gap-3 text-right"
            >
              <span className="text-xs tracking-[0.5em] text-purple-400/80 uppercase font-light">
                Role
              </span>
              <p className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight drop-shadow-[0_2px_24px_rgba(0,0,0,0.9)]">
                Full Stack<br />Developer
              </p>
              <p className="text-sm text-purple-300/70 tracking-widest uppercase font-light mt-1">
                Generative AI Builder
              </p>
              <p className="text-sm text-purple-300/50 tracking-widest uppercase font-light">
                Full Stack Developer &amp; AI Enthusiast
              </p>
            </motion.div>

            {/* Phase 2 — "Passionate about…" */}
            <motion.p
              style={{ opacity: phase2Opacity }}
              className="absolute text-right text-sm sm:text-xl md:text-2xl text-zinc-100 leading-relaxed font-light drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
            >
              Passionate about{" "}
              <span className="text-purple-300 font-semibold">performance optimization</span>{" "}
              and delivering intuitive user experiences that solve real-world problems.
            </motion.p>

            {/* Phase 3 — About Me description */}
            <motion.p
              style={{ opacity: phase3Opacity }}
              className="absolute text-right text-sm sm:text-lg md:text-xl text-zinc-200 leading-relaxed font-light drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
            >
              Final year Computer Engineering student at Vidyalankar Institute of Technology. I build full-stack web apps and AI-powered tools — from APIs to interactive UIs.{" "}
              <span className="text-purple-300 font-semibold">Interned at Accenture and DeepCytes Cyber Labs.</span>
            </motion.p>

          </div>

        </div>

        {/* ── Scroll indicator ─────────────────────────────────────────────── */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-9 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
        >
          <span className="text-[9px] tracking-[0.55em] text-white/25 uppercase">Scroll</span>
          <motion.div
            animate={{ opacity: [0.2, 0.55, 0.2], scaleY: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
            className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </div>
  );
}
