"use client";
import { useState } from "react";
import Lightbox, { Img } from "./Lightbox";

export default function Gallery({ images, wide = false }: { images: Img[]; wide?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className={`grid gap-4 ${wide ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3"}`}>
        {images.map((im, i) => (
          <li key={im.src + i}>
            <button onClick={() => setOpen(i)} className="group block w-full overflow-hidden rounded-2xl bg-lav shadow-card" aria-label={`Open: ${im.alt}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.src} alt={im.alt} loading="lazy" className={`w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none ${wide ? "max-h-[560px] object-cover object-top" : "aspect-[9/16] object-cover object-top"}`} />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox images={images} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </>
  );
}
