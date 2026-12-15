import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { projects, type Section } from "@/data/projects";
import Gallery from "@/components/Gallery";
import { Footer } from "@/components/Sections";

const withCase = projects.filter((p) => p.caseStudy);
export const dynamicParams = false;
export function generateStaticParams() { return withCase.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = withCase.find((x) => x.slug === params.slug);
  return p ? { title: `${p.name} case study`, description: p.description, openGraph: { images: [p.images[0].src] } } : {};
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = withCase.find((x) => x.slug === params.slug);
  if (!p || !p.caseStudy) notFound();
  const render = (s: Section) => (
    <section key={s.title} aria-labelledby={s.title.replace(/\W+/g, "-")}>
      <h2 id={s.title.replace(/\W+/g, "-")} className="text-2xl font-semibold text-violet-ink">{s.title}</h2>
      {s.body && <p className="mt-3 max-w-prose leading-8">{s.body}</p>}
      {s.points && <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 leading-7">{s.points.map((x) => <li key={x}>{x}</li>)}</ul>}
      {s.placeholder && <p className="mt-3 rounded-xl border-2 border-dashed border-violet/60 bg-lav/60 p-4 text-sm">Editable placeholder: {s.placeholder}</p>}
      {s.images && <div className="mt-6"><Gallery images={s.images} wide={s.wide} /></div>}
    </section>
  );
  const proto = (
    <section key="interactive-prototype" aria-labelledby="interactive-prototype">
      <h2 id="interactive-prototype" className="text-2xl font-semibold text-violet-ink">Interactive prototype</h2>
      {p.prototypes?.length
        ? <div className="mt-4 flex flex-wrap gap-3">{p.prototypes.map((t) => (
            <a key={t.url} href={t.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-violet px-5 font-medium text-white hover:bg-violet-ink">Open {t.label} in Figma<ExternalLink size={16} /></a>))}</div>
        : <p className="mt-3 max-w-prose rounded-xl bg-lav/60 p-4 text-sm">Prototype link coming soon.</p>}
    </section>
  );
  return (
    <>
      <header className="bg-lav">
        <div className="mx-auto max-w-4xl px-5 py-12">
          <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-violet-ink hover:underline"><ArrowLeft size={16} />All projects</Link>
          <p className="mt-6 text-sm text-violet-ink">{p.categories.join(", ")}</p>
          <h1 className="mt-1 text-4xl font-semibold sm:text-5xl">{p.name}</h1>
          <p className="mt-4 max-w-prose text-lg leading-8">{p.description}</p>
          {p.prototypes && <div className="mt-6 flex flex-wrap gap-3">{p.prototypes.map((t) => (
            <a key={t.url} href={t.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-violet px-5 font-medium text-white hover:bg-violet-ink">{t.label}<ExternalLink size={16} /></a>))}</div>}
        </div>
      </header>
      <main className="mx-auto max-w-4xl space-y-14 px-5 py-14">
        {p.caseStudy.map((s) => s.title.startsWith("Challenges") ? [proto, render(s)] : render(s))}
      </main>
      <Footer />
    </>
  );
}
