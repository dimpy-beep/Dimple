"use client";
import { useEffect, useState } from "react";
import { ArrowUp, Menu, X } from "lucide-react";

const links = [["projects", "Projects"], ["process", "Process"], ["tools", "Tools"], ["skills", "Skills"], ["beyond", "Beyond design"], ["connect", "Connect"]];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  const item = (id: string) => `rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === id ? "bg-violet text-white" : "text-ink hover:bg-lav"}`;
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-lav-deep/60 bg-white/90 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="/#top" className="font-script text-2xl font-bold text-violet-ink">Dimple Verma</a>
          <ul className="hidden gap-1 md:flex">
            {links.map(([id, label]) => <li key={id}><a href={`/#${id}`} className={item(id)} aria-current={active === id ? "true" : undefined}>{label}</a></li>)}
          </ul>
          <button className="rounded-full p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        {open && (
          <ul id="mobile-menu" className="border-t border-lav-deep/60 bg-white px-5 py-3 md:hidden">
            {links.map(([id, label]) => <li key={id}><a href={`/#${id}`} onClick={() => setOpen(false)} className="block py-3 text-base font-medium">{label}</a></li>)}
          </ul>
        )}
      </header>
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 rounded-full bg-violet p-3 text-white shadow-card hover:bg-violet-ink"><ArrowUp size={20} /></button>
      )}
    </>
  );
}
