"use client";
import { Download, Linkedin, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { hobbies, site, skillGroups, SHOW_UNCONFIRMED_SKILLS, tools } from "@/data/site";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";

function ToolCard({ t }: { t: (typeof tools)[number] }) {
  const lg = t.size === "lg", md = t.size === "md";
  const span = lg ? "sm:col-span-2 lg:row-span-2" : md ? "lg:row-span-2" : "lg:col-span-2";
  const bg = lg ? "bg-gradient-to-br from-violet/25 via-white to-lav" : md ? "bg-gradient-to-b from-lav to-white" : "bg-gradient-to-r from-white to-lav";
  const logo = lg ? "h-20 w-20" : md ? "h-14 w-14" : "h-12 w-12";
  return (
    <li className={`${span} h-full`}>
      <Reveal className="h-full">
        <div
          onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}
          className={`group relative flex h-full overflow-hidden rounded-3xl ring-1 ring-lav-deep/60 shadow-card transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none ${bg} ${lg ? "flex-col justify-between p-7" : md ? "flex-col justify-between p-5" : "items-center gap-4 p-5"}`}>
          <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgba(139,124,246,0.22),transparent_65%)]" />
          <div className={`relative flex ${lg || md ? "items-start justify-between" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.icon} alt="" width={80} height={80} loading="lazy" className={`${logo} shrink-0 rounded-2xl object-contain transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none`} />
            {lg && <span className="rounded-full bg-violet px-3 py-1 text-xs font-medium text-white">Primary tool</span>}
          </div>
          <div className="relative">
            <p className="text-xs font-medium uppercase tracking-wide text-violet-ink/80">{t.group}</p>
            <h3 className={`font-semibold ${lg ? "mt-1 text-3xl" : "text-xl"}`}>{t.name}</h3>
            <p className={`mt-1 leading-6 text-ink/80 ${lg ? "max-w-md text-base" : "text-sm"}`}>{t.text}</p>
            {(lg || md) && <ul className="mt-4 flex flex-wrap gap-2">{t.tags.map((x) => <li key={x} className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-violet-ink ring-1 ring-lav-deep">{x}</li>)}</ul>}
          </div>
        </div>
      </Reveal>
    </li>
  );
}

export function Tools() {
  return (
    <section id="tools" aria-labelledby="tools-h" className="bg-lav py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle id="tools-h">Tools I use</SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[160px] lg:grid-cols-4">
          {tools.map((t) => <ToolCard key={t.name} t={t} />)}
        </ul>
      </div>
    </section>
  );
}

type Skill = [string, boolean, "lg" | "md" | "sm"];
const pillStyle = {
  lg: "bg-violet-ink px-5 py-2.5 text-lg font-medium text-white shadow-card",
  md: "bg-lav px-4 py-2 text-base text-ink",
  sm: "bg-white px-3 py-1.5 text-sm text-ink/80 ring-1 ring-lav-deep",
};
const tilt = [-3, 2, -1.5, 3, -2, 1];

function Pill({ s, i }: { s: Skill; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li className={`cursor-default rounded-full ${pillStyle[s[2]]}`}
      animate={reduce ? { rotate: 0 } : { y: [0, -5, 0], rotate: tilt[i % tilt.length] }}
      transition={reduce ? undefined : { y: { duration: 3 + (i % 4) * 0.7, repeat: Infinity, ease: "easeInOut", delay: (i % 5) * 0.3 }, rotate: { duration: 0 } }}
      whileHover={{ scale: 1.12, rotate: 0 }}>
      {s[0]}
    </motion.li>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-h" className="mx-auto max-w-6xl px-5 py-20">
      <SectionTitle id="skills-h">My design skills</SectionTitle>
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {skillGroups.map((g, gi) => {
          const items = (g.skills as Skill[]).filter(([, ok]) => ok || SHOW_UNCONFIRMED_SKILLS);
          if (!items.length) return null;
          const half = Math.ceil(items.length / 2);
          const top = items.slice(0, half), bottom = items.slice(half);
          return (
            <Reveal key={g.name}>
              <div role="group" aria-labelledby={`skill-group-${gi}`} className="relative isolate flex flex-col items-center px-4 py-10 text-center">
                <span aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(closest-side,#EDE8FB,transparent)]" />
                <h3 id={`skill-group-${gi}`} className="order-2 my-6 text-3xl font-semibold text-violet-ink sm:text-4xl">{g.name}</h3>
                <ul className="order-1 flex flex-wrap items-center justify-center gap-3">{top.map((s, i) => <Pill key={s[0]} s={s} i={i + gi} />)}</ul>
                {bottom.length > 0 && <ul className="order-3 flex flex-wrap items-center justify-center gap-3">{bottom.map((s, i) => <Pill key={s[0]} s={s} i={i + half + gi} />)}</ul>}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Beyond() {
  const [open, setOpen] = useState<number | null>(null);
  const imgs = hobbies.map((h) => ({ src: h.src, alt: h.caption }));
  const tilt = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1", "rotate-1", "-rotate-2"];
  return (
    <section id="beyond" aria-labelledby="beyond-h" className="bg-lav py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle id="beyond-h" sub="Things I love doing.">Beyond design</SectionTitle>
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {hobbies.map((h, i) => (
            <li key={i} className={`${tilt[i % 6]} transition-transform duration-300 hover:rotate-0 hover:scale-105 motion-reduce:transform-none`}>
              <button onClick={() => setOpen(i)} className="block w-full rounded-2xl bg-white p-3 pb-4 text-left shadow-card" aria-label={`Open photo: ${h.caption}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.src} alt={h.caption} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
                <span className="mt-3 block font-script text-2xl text-violet-ink">{h.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && <Lightbox images={imgs} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </section>
  );
}

export function Connect() {
  const b = "inline-flex min-h-12 items-center gap-2 rounded-xl px-6 font-medium";
  return (
    <section id="connect" aria-labelledby="connect-h" className="mx-auto max-w-6xl px-5 py-24 text-center">
      <h2 id="connect-h" className="mx-auto max-w-2xl text-3xl font-semibold sm:text-5xl">Have an interesting problem to solve? <span className="font-script text-violet">Let’s talk.</span></h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={`mailto:${site.email}`} className={`${b} bg-violet text-white hover:bg-violet-ink`}><Mail size={18} />Email me</a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={`${b} border-2 border-violet text-violet-ink hover:bg-lav`}><Linkedin size={18} />LinkedIn</a>
        <a href={site.resume} target="_blank" rel="noopener noreferrer" className={`${b} border-2 border-violet text-violet-ink hover:bg-lav`}><Download size={18} />Download resume</a>
      </div>
    </section>
  );
}

export function Footer() {
  return <footer className="border-t border-lav-deep/60 py-8 text-center text-sm text-ink/70">© {new Date().getFullYear()} {site.name}. All rights reserved.</footer>;
}
