"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { categories, projects } from "@/data/projects";
import SectionTitle from "./SectionTitle";
import Lightbox from "./Lightbox";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Projects() {
  const [cat, setCat] = useState<string>("All");
  const [i, setI] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [view, setView] = useState<{ p: number; i: number } | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-14, 0, 14]);
  const nextStamp = useTransform(x, [-140, -40], [1, 0]);
  const backStamp = useTransform(x, [40, 140], [0, 1]);
  // cards behind the top one move up in step with the drag/exit, so nothing waits for the swap
  const prog = useTransform(x, (v) => Math.min(Math.abs(v) / 280, 1));
  const behind = [
    null,
    { scale: useTransform(prog, [0, 1], [0.95, 1]), y: useTransform(prog, [0, 1], [16, 0]), opacity: useTransform(prog, [0, 1], [0.8, 1]) },
    { scale: useTransform(prog, [0, 1], [0.9, 0.95]), y: useTransform(prog, [0, 1], [32, 16]), opacity: useTransform(prog, [0, 1], [0.6, 0.8]) },
  ];
  const busy = useRef(false);
  const moved = useRef(false);

  const list = projects.filter((p) => cat === "All" || p.categories.includes(cat));
  const n = list.length;
  const cur = n ? i % n : 0;

  // reset the drag offset after the new top card is in the DOM, before paint (no flicker)
  useIso(() => { x.set(0); busy.current = false; setExiting(false); }, [i, cat, x]);

  // fling the top card off-screen. Starts fast (ease-out) so it carries the finger's momentum instead of
  // starting from a standstill; faster flicks finish sooner.
  const go = (dir: 1 | -1, velocity = 0) => {
    if (busy.current || n < 2) return;
    busy.current = true;
    setExiting(true); // lock dragging while the card flies off, so the animation can't be interrupted
    const w = typeof window !== "undefined" ? window.innerWidth : 600;
    const dist = w * 0.9 + 200;
    const target = -dir * dist;
    const remaining = Math.abs(target - x.get());
    const dur = reduce ? 0 : Math.min(0.38, Math.max(0.18, remaining / Math.max(Math.abs(velocity), 1400)));
    animate(x, target, { duration: dur, ease: [0.2, 0.7, 0.3, 1], onComplete: () => setI((v) => (v + dir + n) % n) });
  };
  const pick = (c: string) => { setCat(c); setI(0); };
  const chip = (on: boolean) => `min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${on ? "bg-violet text-white" : "bg-lav text-ink hover:bg-lav-deep"}`;
  const arrow = "grid h-12 w-12 place-items-center rounded-full bg-white text-violet-ink shadow-card ring-1 ring-lav-deep/60 hover:bg-lav disabled:opacity-40";
  const btn = "inline-flex min-h-11 items-center rounded-xl bg-violet px-4 text-sm font-medium text-white hover:bg-violet-ink";
  if (!n) return null;
  // keep DOM order stable (layering is done with zIndex) so React never moves nodes mid-swipe
  const stack = [2, 1, 0].filter((k) => k < n).map((k) => ({ k, p: list[(cur + k) % n] }))
    .sort((a, b) => list.indexOf(a.p) - list.indexOf(b.p));

  return (
    <section id="projects" aria-labelledby="projects-h" className="mx-auto max-w-6xl px-5 py-20">
      <SectionTitle id="projects-h" sub="Swipe through my work, or use the arrows.">My projects</SectionTitle>
      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {["All", ...categories].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => pick(c)} className={chip(cat === c)}>{c}</button>)}
      </div>

      <div role="region" aria-roledescription="carousel" aria-label="Projects" tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}
        className="mx-auto w-full max-w-[420px] rounded-3xl outline-offset-8">
        <div className="relative h-[min(74vh,640px)] min-h-[520px] w-full">
          {stack.map(({ k, p }) => {
            const top = k === 0;
            return (
              <motion.article key={p.slug} aria-hidden={!top}
                {...(top ? { "aria-roledescription": "slide", "aria-label": `${cur + 1} of ${n}: ${p.name}` } : {})}
                drag="x" dragListener={top && !exiting} dragMomentum={false} dragElastic={0}
                style={top ? { x, rotate: reduce ? 0 : rotate, zIndex: 3, willChange: "transform" } : { ...behind[k]!, zIndex: 3 - k, pointerEvents: "none", willChange: "transform" }}
                onPointerDown={() => { moved.current = false; }}
                onDragStart={() => { moved.current = true; }}
                onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -90 || info.velocity.x < -450) go(1, info.velocity.x);
                  else if (info.offset.x > 90 || info.velocity.x > 450) go(-1, info.velocity.x);
                  else animate(x, 0, { type: "spring", stiffness: 520, damping: 34, velocity: info.velocity.x });
                }}
                className={`absolute inset-0 flex touch-pan-y flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-lav-deep/60 ${top ? "cursor-grab active:cursor-grabbing" : ""}`}>
                <div className="relative min-h-0 flex-1 bg-lav">
                  <Image src={p.cover ?? p.images[0].src} alt={top ? p.images[0].alt : ""} fill quality={70} loading="eager" priority={top}
                    sizes="(max-width: 480px) 92vw, 420px" draggable={false} className="select-none object-cover object-top" />
                </div>
                <div className="shrink-0 p-5">
                  <p className="text-sm text-violet-ink">{p.categories.join(", ")}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink/80">{p.description}</p>
                  {top && (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {p.caseStudy
                        ? <Link href={`/case-studies/${p.slug}`} className={btn}>View case study</Link>
                        : <button onClick={() => setView({ p: projects.indexOf(p), i: 0 })} className={btn}>View screens</button>}
                      {p.prototypes?.[0] && <a href={p.prototypes[0].url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-violet-ink hover:underline">Prototype <ExternalLink size={14} /></a>}
                    </div>
                  )}
                </div>
                {top && !reduce && n > 1 && <>
                  <motion.span aria-hidden style={{ opacity: nextStamp }} className="pointer-events-none absolute right-4 top-4 rotate-6 rounded-lg border-4 border-violet bg-white/90 px-3 py-1 text-xl font-bold tracking-wide text-violet-ink">NEXT</motion.span>
                  <motion.span aria-hidden style={{ opacity: backStamp }} className="pointer-events-none absolute left-4 top-4 -rotate-6 rounded-lg border-4 border-violet bg-white/90 px-3 py-1 text-xl font-bold tracking-wide text-violet-ink">BACK</motion.span>
                </>}
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button onClick={() => go(-1)} disabled={n < 2} aria-label="Previous project" className={arrow}><ChevronLeft /></button>
          <p className="min-w-16 text-center text-sm font-medium" aria-live="polite">{cur + 1} / {n}</p>
          <button onClick={() => go(1)} disabled={n < 2} aria-label="Next project" className={arrow}><ChevronRight /></button>
        </div>
      </div>
      {view && <Lightbox images={projects[view.p].images} index={view.i} onClose={() => setView(null)} onChange={(i) => setView({ p: view.p, i })} />}
    </section>
  );
}
