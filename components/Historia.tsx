'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MARCOS } from '@/content/historia';
import { dy } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export default function Historia() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.linha-fill', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.linha-box', start: 'top 60%', end: 'bottom 60%', scrub: 0.4 },
      });
      gsap.utils.toArray<HTMLElement>('.marco').forEach((el) => {
        gsap.from(el, { opacity: 0, y: dy(50), duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="historia" className="relative z-10 bg-[var(--fundo)] px-[5vw] py-[16vh]">
      <h2 data-revela className="display text-[clamp(4.4rem,11vw,11rem)] text-[var(--tinta)]">
        Mais de um século <em className="text-[var(--acento)]">no ar</em>
      </h2>

      <ol className="linha-box relative mt-[10vh] flex flex-col gap-[10vh] pl-8 md:gap-[8vh] md:pl-0">
        <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-[var(--tinta)]/15 md:left-1/2" />
        <span aria-hidden className="linha-fill absolute bottom-0 left-0 top-0 w-px origin-top bg-[var(--acento)] md:left-1/2" />
        {MARCOS.map((m, i) => (
          <li key={m.ano} className={`marco glow relative -m-4 p-4 md:w-1/2 ${i % 2 ? 'md:ml-auto md:pl-[calc(5vw+1rem)]' : 'md:pr-[5vw] md:text-right'}`}>
            <span aria-hidden className={`absolute top-[0.9em] size-3 -translate-x-1/2 rounded-full bg-[var(--acento)] -left-8 translate-x-[-0.5px] md:top-[3.2rem] ${i % 2 ? 'md:-left-[0.4rem]' : 'md:-right-[0.4rem] md:left-auto md:translate-x-1/2'}`} />
            <p className="display text-[clamp(4.6rem,10vw,10rem)] text-[var(--tinta)]">{m.ano}</p>
            <h3 className="display mt-2 text-[clamp(1.9rem,3vw,3rem)] italic text-[var(--acento)]">{m.titulo}</h3>
            <p className={`mt-3 max-w-[30rem] text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--tinta)] ${i % 2 ? '' : 'md:ml-auto'}`}>{m.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
