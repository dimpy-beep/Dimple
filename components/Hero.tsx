"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Linkedin } from "lucide-react";
import { site } from "@/data/site";

export default function Hero() {
  const reduce = useReducedMotion();
  const a = (d: number) => reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d } };
  return (
    <section id="top" className="bg-lav">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-[340px_1fr] md:py-20">
        <motion.div {...a(0)} className="relative mx-auto w-full max-w-[300px] md:max-w-none">
          <div aria-hidden className="absolute -bottom-4 -left-4 h-full w-full rounded-lg bg-violet/40" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.heroPhoto} alt="Portrait of Dimple Verma standing beside a green plant" className="relative aspect-[3/4] w-full rounded-lg object-cover" />
        </motion.div>
        <motion.div {...a(0.15)} className="rounded-3xl bg-white p-6 shadow-card sm:p-10">
          <h1 className="text-4xl font-semibold sm:text-6xl">
            Hi, <span className="font-script text-violet">I’m Dimple</span> <span aria-hidden>🎮</span>
          </h1>
          <p className="mt-1 text-lg font-medium text-violet-ink">{site.title}</p>
          <p className="mt-5 max-w-prose text-base leading-8 sm:text-lg">{site.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex min-h-12 items-center rounded-xl bg-violet px-6 font-medium text-white hover:bg-violet-ink">View my work</a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-violet px-6 font-medium text-violet-ink hover:bg-lav"><Download size={18} />Download resume</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl px-4 font-medium text-violet-ink hover:bg-lav"><Linkedin size={18} />LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
