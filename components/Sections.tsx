"use client";
import { Download, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { hobbies, site, skillGroups, SHOW_UNCONFIRMED_SKILLS, tools } from "@/data/site";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";

export function Tools() {
  const groups = ["Design", "AI and Productivity"];
  return (
    <section id="tools" aria-labelledby="tools-h" className="bg-lav py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle id="tools-h">Tools I use</SectionTitle>
        {groups.map((g) => (
          <div key={g} className="mb-8">
            <h3 className="mb-4 text-lg font-semibold">{g}</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tools.filter((t) => t.group === g).map((t) => (
                <li key={t.name} className="h-full"><Reveal className="h-full">
                  <div className="flex h-full min-h-[148px] items-start gap-4 rounded-2xl bg-white p-5 shadow-card transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.icon} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 rounded-xl object-contain" />
                    <div className="min-w-0"><h4 className="font-semibold">{t.name}</h4><p className="mt-1 text-sm leading-6 text-ink/80">{t.text}</p></div>
                  </div>
                </Reveal></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-h" className="mx-auto max-w-6xl px-5 py-20">
      <SectionTitle id="skills-h">My design skills</SectionTitle>
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((g) => {
          const items = g.skills.filter(([, ok]) => ok || SHOW_UNCONFIRMED_SKILLS);
          if (!items.length) return null;
          return (
            <Reveal key={g.name}>
              <div className="h-full rounded-3xl bg-white p-6 shadow-card ring-1 ring-lav-deep/60">
                <h3 className="text-xl font-semibold text-violet-ink">{g.name}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map(([s]) => <li key={s} className="rounded-full bg-lav px-4 py-2 text-sm transition-colors hover:bg-violet hover:text-white">{s}</li>)}
                </ul>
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
