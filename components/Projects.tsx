"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { categories, projects, type Project } from "@/data/projects";
import SectionTitle from "./SectionTitle";
import Lightbox from "./Lightbox";

const STICK_TOP = 96; // px below the top of the screen where cards stick (clears the nav)
const STEP = 14;      // px each stacked card peeks out below the one in front

function Card({ p, i, n, progress, reduce, onView }: {
  p: Project; i: number; n: number; progress: MotionValue<number>; reduce: boolean | null; onView: () => void;
}) {
  // as later cards slide over this one, it shrinks and dims slightly
  const target = 1 - (n - 1 - i) * 0.04;
  const scale = useTransform(progress, [i / n, 1], [1, reduce ? 1 : target]);
  const dim = useTransform(progress, [i / n, 1], [0, reduce ? 0 : 0.18 * (n - 1 - i > 0 ? 1 : 0)]);
  const btn = "inline-flex min-h-11 items-center rounded-xl bg-violet px-5 text-sm font-medium text-white transition-colors hover:bg-violet-ink";
  return (
    <div className="sticky mb-6 md:mb-10" style={{ top: STICK_TOP + i * STEP }}>
      <motion.article style={{ scale, transformOrigin: "50% 0%" }} aria-label={`${i + 1} of ${n}: ${p.name}`}
        className="relative flex h-[min(76vh,600px)] min-h-[460px] flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-lav-deep/60 will-change-transform md:h-[min(70vh,520px)] md:min-h-[440px] md:flex-row">
        <div className="relative min-h-0 flex-1 bg-lav md:basis-[58%] md:flex-none">
          <Image src={p.cover ?? p.images[0].src} alt={p.images[0].alt} fill quality={75} priority={i < 2}
            sizes="(max-width: 768px) 92vw, 640px" className="object-cover object-top" />
        </div>
        <div className="flex shrink-0 flex-col justify-center p-6 md:min-h-0 md:flex-1 md:p-10">
          <p className="font-script text-3xl leading-none text-violet">{String(i + 1).padStart(2, "0")}</p>
          <p className="mt-3 text-sm text-violet-ink">{p.categories.join(", ")}</p>
          <h3 className="mt-1 text-2xl font-semibold md:text-3xl">{p.name}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-ink/80 md:line-clamp-5 md:text-base md:leading-7">{p.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {p.caseStudy
              ? <Link href={`/case-studies/${p.slug}`} className={btn}>View case study</Link>
              : <button onClick={onView} className={btn}>View screens</button>}
            {p.prototypes?.[0] && <a href={p.prototypes[0].url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-violet-ink hover:underline">Prototype <ExternalLink size={14} /></a>}
          </div>
        </div>
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const [cat, setCat] = useState<string>("All");
  const [view, setView] = useState<{ p: number; i: number } | null>(null);
  const reduce = useReducedMotion();
  const list = projects.filter((p) => cat === "All" || p.categories.includes(cat));
  const n = list.length;
  const chip = (on: boolean) => `min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${on ? "bg-violet text-white" : "bg-lav text-ink hover:bg-lav-deep"}`;

  return (
    <section id="projects" aria-labelledby="projects-h" className="mx-auto max-w-6xl px-5 py-20">
      <SectionTitle id="projects-h" sub="Scroll through my work.">My projects</SectionTitle>
      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {["All", ...categories].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>{c}</button>)}
      </div>
      <Stack key={cat} list={list} n={n} reduce={reduce} onView={(p) => setView({ p: projects.indexOf(p), i: 0 })} />
      {view && <Lightbox images={projects[view.p].images} index={view.i} onClose={() => setView(null)} onChange={(i) => setView({ p: view.p, i })} />}
    </section>
  );
}

function Stack({ list, n, reduce, onView }: { list: Project[]; n: number; reduce: boolean | null; onView: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // 0 when the stack's top reaches the sticky line, 1 when its bottom does
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref}>
      {list.map((p, i) => <Card key={p.slug} p={p} i={i} n={n} progress={scrollYProgress} reduce={reduce} onView={() => onView(p)} />)}
    </div>
  );
}
