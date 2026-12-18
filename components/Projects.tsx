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
// paper tints stay inside the brand's lavender and violet family
const papers = ["bg-[#EDE8FB]", "bg-[#E2E6FE]", "bg-[#F1E6FA]"];
const topTilt = [-1.5, 1.2, -0.8];
const tiltFor = (k: number, idx: number) => (k === 0 ? topTilt[idx % 3] : k === 1 ? 4 : -4.5);

export default function Projects() {
  const [cat, setCat] = useState<string>("All");
  const [i, setI] = useState(0);
  const [view, setView] = useState<{ p: number; i: number } | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-260, 260], [-12, 12]);
  const nextStamp = useTransform(x, [-140, -40], [1, 0]);
  const backStamp = useTransform(x, [40, 140], [0, 1]);
  const busy = useRef(false);
  const moved = useRef(false);

  const list = projects.filter((p) => cat === "All" || p.categories.includes(cat));
  const n = list.length;
  const cur = n ? i % n : 0;

  // reset the drag offset after the new top card is in the DOM, before paint (no flicker)
  useIso(() => { x.set(0); busy.current = false; }, [i, cat, x]);

  const go = (dir: 1 | -1) => {
    if (busy.current || n < 2) return;
    busy.current = true;
    animate(x, -dir * (typeof window !== "undefined" ? window.innerWidth : 600), {
      duration: reduce ? 0 : 0.22, ease: "easeIn",
      onComplete: () => setI((v) => (v + dir + n) % n),
    });
  };
  const pick = (c: string) => { setCat(c); setI(0); };
  const chip = (on: boolean) => `min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${on ? "bg-violet text-white" : "bg-lav text-ink hover:bg-lav-deep"}`;
  const arrow = "grid h-12 w-12 place-items-center rounded-full bg-white text-violet-ink shadow-card ring-1 ring-lav-deep/60 hover:bg-lav disabled:opacity-40";
  const btn = "inline-flex min-h-11 items-center rounded-xl bg-violet-ink px-4 text-sm font-medium text-white hover:bg-ink";
  if (!n) return null;
  const stack = [2, 1, 0].filter((k) => k < n).map((k) => ({ k, p: list[(cur + k) % n] }));

  return (
    <section id="projects" aria-labelledby="projects-h" className="mx-auto max-w-6xl px-5 py-20">
      <SectionTitle id="projects-h" sub="Swipe through my work, or use the arrows.">My projects</SectionTitle>
      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {["All", ...categories].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => pick(c)} className={chip(cat === c)}>{c}</button>)}
      </div>

      {/* pinboard */}
      <div className="mx-auto w-full max-w-[540px] rounded-[2rem] bg-lav/50 p-6 ring-1 ring-lav-deep/50 [background-image:radial-gradient(#D9D0F8_1.5px,transparent_1.5px)] [background-size:22px_22px] sm:p-9">
        <div role="region" aria-roledescription="carousel" aria-label="Projects" tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}
          className="mx-auto w-full max-w-[420px] rounded-3xl outline-offset-8">
          <div className="relative h-[min(74vh,640px)] min-h-[520px] w-full">
            {stack.map(({ k, p }) => {
              const top = k === 0;
              const idx = projects.indexOf(p);
              return (
                <motion.article key={p.slug} aria-hidden={!top}
                  {...(top ? { "aria-roledescription": "slide", "aria-label": `${cur + 1} of ${n}: ${p.name}` } : {})}
                  initial={false}
                  animate={{ scale: 1 - k * 0.04, y: k * 14, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  drag={top ? "x" : false} dragMomentum={false}
                  style={top ? { x, rotate: reduce ? 0 : rotate, zIndex: 3, willChange: "transform" } : { zIndex: 3 - k, pointerEvents: "none" }}
                  onPointerDown={() => { moved.current = false; }}
                  onDragStart={() => { moved.current = true; }}
                  onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -100 || info.velocity.x < -500) go(1);
                    else if (info.offset.x > 100 || info.velocity.x > 500) go(-1);
                    else animate(x, 0, { type: "spring", stiffness: 420, damping: 32 });
                  }}
                  className={`absolute inset-0 touch-pan-y ${top ? "cursor-grab active:cursor-grabbing" : ""}`}>
                  {/* the sticky note */}
                  <motion.div initial={false} animate={{ rotate: reduce ? 0 : tiltFor(k, idx) }} transition={{ type: "spring", stiffness: 200, damping: 22 }}
                    className={`relative flex h-full flex-col rounded-[3px] p-4 pb-5 shadow-[0_14px_22px_-10px_rgba(91,73,214,0.45),0_2px_4px_rgba(26,22,37,0.08)] ${papers[idx % 3]}`}>
                    {/* tape */}
                    <span aria-hidden className="pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 border border-white/50 bg-violet/30" />
                    {/* curled corner */}
                    <span aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-9 w-9 bg-[linear-gradient(135deg,transparent_50%,rgba(91,73,214,0.16)_50%)]" />
                    {/* the screenshot, stuck on the note */}
                    <div className="min-h-0 flex-1 bg-white p-1.5 shadow-md">
                      <div className="relative h-full w-full overflow-hidden bg-lav">
                        <Image src={p.images[0].src} alt={top ? p.images[0].alt : ""} fill quality={70} priority={top}
                          sizes="(max-width: 480px) 92vw, 420px" draggable={false} className="select-none object-cover object-top" />
                      </div>
                    </div>
                    <div className="shrink-0 pt-4">
                      <p className="font-script text-xl leading-none text-violet-ink">{p.categories.join(" · ")}</p>
                      <h3 className="mt-1 font-script text-4xl font-bold leading-none text-ink">{p.name}</h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink/85">{p.description}</p>
                      {top && (
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          {p.caseStudy
                            ? <Link href={`/case-studies/${p.slug}`} className={btn}>View case study</Link>
                            : <button onClick={() => setView({ p: projects.indexOf(p), i: 0 })} className={btn}>View screens</button>}
                          {p.prototypes?.[0] && <a href={p.prototypes[0].url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-violet-ink hover:underline">Prototype <ExternalLink size={14} /></a>}
                        </div>
                      )}
                    </div>
                  </motion.div>
                  {top && !reduce && n > 1 && <>
                    <motion.span aria-hidden style={{ opacity: nextStamp }} className="pointer-events-none absolute right-4 top-6 z-20 rotate-6 rounded-lg border-4 border-violet-ink bg-white/90 px-3 py-1 text-xl font-bold tracking-wide text-violet-ink">NEXT</motion.span>
                    <motion.span aria-hidden style={{ opacity: backStamp }} className="pointer-events-none absolute left-4 top-6 z-20 -rotate-6 rounded-lg border-4 border-violet-ink bg-white/90 px-3 py-1 text-xl font-bold tracking-wide text-violet-ink">BACK</motion.span>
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
      </div>
      {view && <Lightbox images={projects[view.p].images} index={view.i} onClose={() => setView(null)} onChange={(i) => setView({ p: view.p, i })} />}
    </section>
  );
}
