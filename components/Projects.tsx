"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { categories, projects, type Project } from "@/data/projects";
import SectionTitle from "./SectionTitle";
import Lightbox from "./Lightbox";

function CardBody({ p, onScreens }: { p: Project; onScreens?: () => void }) {
  const btn = "inline-flex min-h-11 items-center rounded-xl bg-violet px-4 text-sm font-medium text-white hover:bg-violet-ink";
  return (
    <>
      <div className="min-h-0 flex-1 overflow-hidden bg-lav">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.images[0].src} alt={onScreens ? p.images[0].alt : ""} draggable={false} loading="lazy" className="h-full w-full select-none object-cover object-top" />
      </div>
      <div className="shrink-0 p-5">
        <p className="text-sm text-violet-ink">{p.categories.join(", ")}</p>
        <h3 className="mt-1 text-2xl font-semibold">{p.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink/80">{p.description}</p>
        {onScreens && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {p.caseStudy
              ? <Link href={`/case-studies/${p.slug}`} className={btn}>View case study</Link>
              : <button onClick={onScreens} className={btn}>View screens</button>}
            {p.prototypes?.[0] && <a href={p.prototypes[0].url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-violet-ink hover:underline">Prototype <ExternalLink size={14} /></a>}
          </div>
        )}
      </div>
    </>
  );
}

export default function Projects() {
  const [cat, setCat] = useState<string>("All");
  const [i, setI] = useState(0);
  const [view, setView] = useState<{ p: number; i?: number } | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-260, 260], [-12, 12]);
  const nextStamp = useTransform(x, [-140, -40], [1, 0]);
  const backStamp = useTransform(x, [40, 140], [0, 1]);
  const busy = useRef(false);
  const moved = useRef(false);

  const list = projects.filter((p) => cat === "All" || p.categories.includes(cat));
  const n = list.length;
  const top = list[n ? i % n : 0];

  const go = (dir: 1 | -1) => {
    if (busy.current || n < 2) return;
    busy.current = true;
    animate(x, -dir * (typeof window !== "undefined" ? window.innerWidth : 600), {
      duration: reduce ? 0 : 0.25,
      onComplete: () => { setI((v) => (v + dir + n) % n); x.set(0); busy.current = false; },
    });
  };
  const pick = (c: string) => { setCat(c); setI(0); x.set(0); };
  const chip = (on: boolean) => `min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${on ? "bg-violet text-white" : "bg-lav text-ink hover:bg-lav-deep"}`;
  const arrow = "grid h-12 w-12 place-items-center rounded-full bg-white text-violet-ink shadow-card ring-1 ring-lav-deep/60 hover:bg-lav disabled:opacity-40";

  if (!top) return null;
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
          {[2, 1].map((k) => n > k && (
            <div key={`${cat}-${k}-${list[(i + k) % n].slug}`} aria-hidden
              className="pointer-events-none absolute inset-0 flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-lav-deep/60"
              style={{ transform: `translateY(${k * 16}px) scale(${1 - k * 0.05})`, opacity: 1 - k * 0.2, zIndex: 3 - k }}>
              <CardBody p={list[(i + k) % n]} />
            </div>
          ))}
          <motion.article key={`${cat}-${top.slug}`} aria-roledescription="slide" aria-label={`${(i % n) + 1} of ${n}: ${top.name}`}
            drag="x" dragMomentum={false} style={{ x, rotate: reduce ? 0 : rotate, zIndex: 3 }}
            onPointerDown={() => { moved.current = false; }}
            onDragStart={() => { moved.current = true; }}
            onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -110 || info.velocity.x < -600) go(1);
              else if (info.offset.x > 110 || info.velocity.x > 600) go(-1);
              else animate(x, 0, { type: "spring", stiffness: 420, damping: 32 });
            }}
            className="absolute inset-0 flex cursor-grab touch-pan-y flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-lav-deep/60 active:cursor-grabbing">
            <CardBody p={top} onScreens={() => setView({ p: projects.indexOf(top) })} />
            {!reduce && n > 1 && <>
              <motion.span aria-hidden style={{ opacity: nextStamp }} className="pointer-events-none absolute right-4 top-4 rotate-6 rounded-lg border-4 border-violet bg-white/90 px-3 py-1 text-xl font-bold tracking-wide text-violet-ink">NEXT</motion.span>
              <motion.span aria-hidden style={{ opacity: backStamp }} className="pointer-events-none absolute left-4 top-4 -rotate-6 rounded-lg border-4 border-violet bg-white/90 px-3 py-1 text-xl font-bold tracking-wide text-violet-ink">BACK</motion.span>
            </>}
          </motion.article>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button onClick={() => go(-1)} disabled={n < 2} aria-label="Previous project" className={arrow}><ChevronLeft /></button>
          <p className="min-w-16 text-center text-sm font-medium" aria-live="polite">{(i % n) + 1} / {n}</p>
          <button onClick={() => go(1)} disabled={n < 2} aria-label="Next project" className={arrow}><ChevronRight /></button>
        </div>
      </div>
      {view && <Lightbox images={projects[view.p].images} index={view.i ?? 0} onClose={() => setView(null)} onChange={(n) => setView({ p: view.p, i: n })} />}
    </section>
  );
}
