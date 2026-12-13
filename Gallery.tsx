'use client';
import { useState } from 'react';
export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0); const [pos, setPos] = useState<string | null>(null);
  if (!images.length) return <div className="aspect-[4/3] bg-mist flex items-center justify-center text-steel text-sm">Product image coming soon</div>;
  return (<div><div className="aspect-[4/3] overflow-hidden bg-mist cursor-zoom-in" onMouseLeave={() => setPos(null)}
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); setPos(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); }}>
      <img src={images[i]} alt={alt} className="w-full h-full object-cover transition-transform duration-150" style={pos ? { transform: 'scale(2)', transformOrigin: pos } : undefined} /></div>
    {images.length > 1 && <div className="mt-2 flex gap-2 overflow-x-auto">{images.map((s, n) => <button key={s} onClick={() => setI(n)} aria-label={`Show image ${n + 1}`} className={`w-20 h-16 shrink-0 border-2 ${n === i ? 'border-ultra' : 'border-transparent'}`}><img src={s} alt="" loading="lazy" className="w-full h-full object-cover" /></button>)}</div>}</div>);
}
