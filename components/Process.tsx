"use client";
import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { process as steps } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function Process() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = steps.length;
  const step = steps[active];
  const select = (i: number, focus = false) => { setActive(i); if (focus) refs.current[i]?.focus(); };
  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: (active + 1) % n, ArrowLeft: (active - 1 + n) % n, Home: 0, End: n - 1 };
    if (e.key in map) { e.preventDefault(); select(map[e.key], true); }
  };
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 380, damping: 30 };

  return (
    <section id="process" aria-labelledby="process-h" className="mx-auto max-w-4xl px-5 py-20">
      <SectionTitle id="process-h" sub="Six levels, from the first question to a clickable prototype. Tap a level to explore.">How I work</SectionTitle>

      <LayoutGroup>
        <div className="relative px-1 pt-10">
          {/* track and progress fill */}
          <div aria-hidden className="absolute left-[26px] right-[26px] top-[62px] h-1 rounded-full bg-lav-deep sm:left-[32px] sm:right-[32px] sm:top-[68px]">
            <motion.div className="h-full rounded-full bg-violet" initial={false} animate={{ width: `${(active / (n - 1)) * 100}%` }} transition={spring} />
          </div>
          <div role="tablist" aria-label="Design process" onKeyDown={onKey} className="relative flex justify-between">
            {steps.map((s, i) => {
              const done = i <= active;
              return (
                <motion.div key={s.title} className="relative flex flex-col items-center"
                  initial={reduce ? false : { opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}>
                  {i === active && (
                    <motion.span layoutId="token" transition={spring} aria-hidden className="absolute -top-9 text-3xl">🎮</motion.span>
                  )}
                  <button ref={(el) => { refs.current[i] = el; }} role="tab" id={`process-tab-${i}`} aria-selected={i === active} aria-controls="process-panel"
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => select(i)}
                    onPointerEnter={(e) => { if (e.pointerType === "mouse") select(i); }}
                    className={`grid h-[52px] w-[52px] place-items-center rounded-full text-lg font-semibold ring-4 ring-white transition-all duration-300 motion-reduce:transition-none sm:h-16 sm:w-16 sm:text-xl ${done ? "bg-violet text-white" : "border-2 border-violet bg-white text-violet-ink"} ${i === active ? "scale-110 shadow-card" : "hover:scale-105"}`}>
                    {i + 1}
                    <span className="sr-only"> {s.title}</span>
                  </button>
                  <span aria-hidden className={`mt-3 hidden text-sm font-medium transition-colors sm:block ${i === active ? "text-violet-ink" : "text-ink/60"}`}>{s.title}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </LayoutGroup>

      <div className="mt-8 min-h-[300px] rounded-3xl bg-lav/60 p-6 ring-1 ring-lav-deep/60 sm:min-h-[260px] sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} role="tabpanel" id="process-panel" aria-labelledby={`process-tab-${active}`} tabIndex={0}
            initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -8 }} transition={{ duration: 0.2 }}>
            <p className="font-script text-2xl text-violet">Level {active + 1} of {n}</p>
            <h3 className="text-2xl font-semibold sm:text-3xl">{step.title}</h3>
            <p className="mt-2 max-w-prose text-base leading-7 text-ink/80">{step.text}</p>
            <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-sm leading-6 sm:text-base">
              {step.details.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {step.tools.length > 0 && <span className="text-sm text-ink/70">Tools:</span>}
                {step.tools.map((t) => <span key={t} className="rounded-full bg-white px-3 py-1 text-sm font-medium text-violet-ink ring-1 ring-lav-deep">{t}</span>)}
              </div>
              <button onClick={() => select((active + 1) % n)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet px-4 text-sm font-medium text-white hover:bg-violet-ink">
                {active === n - 1 ? <>Play again <RotateCcw size={16} /></> : <>Next level: {steps[active + 1].title} <ArrowRight size={16} /></>}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
