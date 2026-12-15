"use client";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type Img = { src: string; alt: string };
export default function Lightbox({ images, index, onClose, onChange }: { images: Img[]; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const prev = () => onChange((index - 1 + images.length) % images.length);
  const next = () => onChange((index + 1) % images.length);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowLeft") prev(); if (e.key === "ArrowRight") next(); };
    document.addEventListener("keydown", h);
    const old = document.body.style.overflow; document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => { document.removeEventListener("keydown", h); document.body.style.overflow = old; };
  });
  const btn = "absolute z-10 rounded-full bg-white p-3 text-ink shadow-card hover:bg-lav";
  return (
    <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-[60] bg-ink/85">
      <button onClick={onClose} aria-label="Close image viewer" className={`${btn} right-4 top-4`}><X size={20} /></button>
      {images.length > 1 && <>
        <button onClick={prev} aria-label="Previous image" className={`${btn} left-4 top-1/2 -translate-y-1/2`}><ChevronLeft size={20} /></button>
        <button onClick={next} aria-label="Next image" className={`${btn} right-4 top-1/2 -translate-y-1/2`}><ChevronRight size={20} /></button>
      </>}
      <div className="h-full overflow-auto px-16 py-16" onClick={onClose}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[index].src} alt={images[index].alt} className="mx-auto h-auto max-w-full rounded-xl bg-white sm:max-w-3xl lg:max-w-4xl" onClick={(e) => e.stopPropagation()} />
        <p className="mt-3 text-center text-sm text-white">{index + 1} / {images.length}</p>
      </div>
    </div>
  );
}
