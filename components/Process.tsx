import { process } from "@/data/site";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-h" className="mx-auto max-w-6xl px-5 py-20">
      <SectionTitle id="process-h" sub="The steps I follow, from first question to clickable prototype.">How I work</SectionTitle>
      <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
        <span aria-hidden className="absolute left-6 right-6 top-6 hidden h-0.5 bg-lav-deep lg:block" />
        {process.map((s, i) => (
          <li key={s.title} className="group relative">
            <Reveal delay={i * 0.07} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-3xl bg-white p-5 shadow-card ring-1 ring-lav-deep/60 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none lg:ring-0">
                <span aria-hidden className="relative z-10 grid h-12 w-12 place-items-center rounded-full bg-violet text-lg font-semibold text-white ring-4 ring-white transition-colors group-hover:bg-violet-ink">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold text-violet-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/80">{s.text}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
