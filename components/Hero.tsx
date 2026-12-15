"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Linkedin, MousePointerClick } from "lucide-react";
import { site } from "@/data/site";

export default function Hero() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const pointer = useRef("");
  const enter = reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 } };

  // The wrapper is collapsed until the photo is hovered, tapped or focused. Content stays in the DOM for SEO and screen readers.
  const wrap = "grid overflow-hidden transition-all duration-700 ease-out motion-reduce:transition-none " + (open
    ? "grid-rows-[1fr] opacity-100 mt-6 lg:mt-0 lg:ml-8 lg:w-[min(660px,calc(100vw_-_460px))]"
    : "grid-rows-[0fr] opacity-0 mt-0 lg:grid-rows-[1fr] lg:ml-0 lg:w-0");

  return (
    <section id="top" className="bg-lav">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-center justify-center px-5 py-14 lg:flex-row">
        <motion.div {...enter} className="relative shrink-0">
          <div aria-hidden className="absolute -bottom-4 -left-4 h-full w-full rounded-lg bg-violet/40" />
          <button type="button" aria-expanded={open} aria-controls="about-card"
            onPointerDown={(e) => { pointer.current = e.pointerType; }}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }}
            onClick={() => { if (pointer.current === "mouse") setOpen(true); else setOpen((o) => !o); pointer.current = ""; }}
            className="group relative block w-[280px] cursor-pointer overflow-hidden rounded-lg sm:w-[320px] lg:w-[340px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.heroPhoto} alt="Portrait of Dimple Verma standing beside a green plant" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
            <span className="sr-only">Show my introduction</span>
            <span aria-hidden className={`absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-violet-ink shadow-card transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}>
              <MousePointerClick size={16} />
              <span className="hidden [@media(hover:hover)]:inline">Hover to meet me</span>
              <span className="[@media(hover:hover)]:hidden">Tap to meet me</span>
            </span>
          </button>
        </motion.div>

        <div id="about-card" className={wrap} onFocus={() => setOpen(true)}>
          <div className="min-h-0 overflow-hidden">
            <div className="p-5 lg:w-[min(660px,calc(100vw_-_460px))]">
              <div className="rounded-3xl bg-white p-6 shadow-card sm:p-10">
                <h1 className="text-4xl font-semibold lg:text-5xl xl:text-6xl">
                  Hi, <span className="font-script text-violet">I’m Dimple</span> <span aria-hidden>🎮</span>
                </h1>
                <p className="mt-1 text-lg font-medium text-violet-ink">{site.title}</p>
                <p className="mt-5 max-w-prose text-base leading-8 sm:text-lg">{site.intro}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#projects" className="inline-flex min-h-12 items-center rounded-xl bg-violet px-6 font-medium text-white hover:bg-violet-ink">View my work</a>
                  <a href={site.resume} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-violet px-6 font-medium text-violet-ink hover:bg-lav"><Download size={18} />Download resume</a>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl px-4 font-medium text-violet-ink hover:bg-lav"><Linkedin size={18} />LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
