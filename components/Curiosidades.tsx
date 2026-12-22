'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { CURIOSIDADES } from '@/content/curiosidades';

function Item({ pergunta, resposta }: { pergunta: string; resposta: string }) {
  const det = useRef<HTMLDetailsElement>(null);
  const body = useRef<HTMLDivElement>(null);

  const alternar = (e: React.MouseEvent) => {
    e.preventDefault();
    const d = det.current!;
    const b = body.current!;
    gsap.killTweensOf(b);
    if (d.open) {
      gsap.to(b, { height: 0, opacity: 0, duration: 0.45, ease: 'power3.inOut', onComplete: () => { d.open = false; } });
    } else {
      d.open = true;
      gsap.fromTo(b, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.55, ease: 'power3.out' });
    }
  };

  return (
    <details ref={det} className="glow group border-t border-[var(--tinta)]/15 px-3">
      <summary onClick={alternar} className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
        <span className="display text-[clamp(2rem,4vw,3.8rem)] leading-[1.02] text-[var(--tinta)] transition-colors group-hover:text-[var(--acento)]">{pergunta}</span>
        <span aria-hidden className="relative size-6 shrink-0">
          <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--acento)]" />
          <span className="absolute inset-y-0 left-1/2 w-px bg-[var(--acento)] transition-transform duration-300 group-open:rotate-90" />
        </span>
      </summary>
      <div ref={body} className="overflow-hidden">
        <p className="max-w-[40rem] pb-8 text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--tinta)]">{resposta}</p>
      </div>
    </details>
  );
}

export default function Curiosidades() {
  return (
    <section id="curiosidades" className="relative z-10 bg-[var(--fundo)] px-[5vw] py-[16vh]">
      <div className="grid gap-[8vh] md:grid-cols-12 md:gap-x-[4vw]">
        <h2 data-revela className="display text-[clamp(3.6rem,6.2vw,6.4rem)] text-[var(--tinta)] md:col-span-5">
          Você <em className="text-[var(--acento)]">já se perguntou?</em>
        </h2>
        <div className="border-b border-[var(--tinta)]/15 md:col-span-7">
          {CURIOSIDADES.map((c) => (
            <Item key={c.pergunta} pergunta={c.pergunta} resposta={c.resposta} />
          ))}
        </div>
      </div>
    </section>
  );
}
