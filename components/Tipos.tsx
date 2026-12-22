'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIPOS } from '@/content/tipos';
import { dy, prefersReduced } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

const ORDEM = ['widebody', 'corredor-unico', 'regional', 'turbohelice', 'executivo', 'cargueiro'];
const LISTA = ORDEM.map((s) => TIPOS.find((t) => t.slug === s)!);
// fato do peso, ligado à foto do widebody
const EXTRA: Record<string, string> = { widebody: 'Um A380 cheio pode decolar com até 575 toneladas.' };

function inclinar(e: React.PointerEvent<HTMLDivElement>) {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  gsap.to(e.currentTarget, { rotationY: px * 6, rotationX: -py * 6, duration: 0.35, ease: 'power2.out', transformPerspective: 1000 });
}
function desinclinar(e: React.PointerEvent<HTMLDivElement>) {
  gsap.to(e.currentTarget, { rotationY: 0, rotationX: 0, duration: 0.5, ease: 'power3.out' });
}

export default function Tipos() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 769px)', () => {
      const row = root.current!.querySelector<HTMLElement>('.tipos-row')!;
      const dist = () => row.scrollWidth - window.innerWidth;
      const move = gsap.to(row, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '.tipos-pin', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      if (!prefersReduced()) gsap.utils.toArray<HTMLElement>('.tipo-img').forEach((img) => {
        gsap.fromTo(img, { xPercent: -9 }, {
          xPercent: 9, ease: 'none',
          scrollTrigger: { trigger: img.parentElement, containerAnimation: move, start: 'left right', end: 'right left', scrub: true },
        });
      });
    });
    mm.add('(max-width: 768px)', () => {
      gsap.utils.toArray<HTMLElement>('.tipo').forEach((el) => {
        gsap.from(el, { opacity: 0, y: dy(40), duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="tipos" className="relative z-10 bg-[var(--fundo)]">
      <div className="tipos-pin overflow-hidden md:h-svh">
        <div className="tipos-row flex flex-col gap-[14vh] px-[5vw] py-[12vh] md:h-full md:w-max md:flex-row md:items-center md:gap-[6vw] md:py-0">
          <div className="md:w-[46vw] md:shrink-0">
            <h2 data-revela className="display text-[clamp(4.4rem,11vw,11rem)] text-[var(--tinta)]">
              Os tipos <em className="text-[var(--acento)]">de avião</em>
            </h2>
            <p className="mt-6 max-w-[26rem] text-[clamp(1.125rem,1.4vw,1.3rem)] leading-relaxed text-[var(--tinta)]/80">
              Seis aviões, seis jeitos de fazer a mesma coisa: levar algo de um lugar a outro pelo ar.
            </p>
          </div>

          {LISTA.map((t, i) => (
            <article key={t.slug} className={`tipo glow group -m-3 p-3 [perspective:1000px] md:w-[52vw] md:shrink-0 ${i % 2 ? 'md:mt-[8vh]' : 'md:-mt-[8vh]'}`}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] [transform-style:preserve-3d]" onPointerMove={inclinar} onPointerLeave={desinclinar}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="tipo-img absolute scale-100 transition-[scale] duration-500 ease-out group-hover:scale-[1.05] group-hover:brightness-110 -inset-x-[10%] inset-y-0 h-full w-[120%] max-w-none object-cover" src={`/img/gen/${t.slug}.webp`} alt={t.alt} loading="lazy" />
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-[1fr_1.1fr] md:items-start md:gap-[3vw]">
                <h3 className="display text-[clamp(3rem,5.6vw,5.6rem)] text-[var(--tinta)] transition-transform duration-300 group-hover:translate-x-2">{t.nome}</h3>
                <div className="text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--tinta)]">
                  <p>{t.frase}</p>
                  {EXTRA[t.slug] && <p className="mt-2 text-[var(--acento)]">{EXTRA[t.slug]}</p>}
                  <p className="mt-3 font-medium text-[var(--tinta)]">
                    {(t.slug === 'cargueiro' ? t.passageiros.replace('carga: ', 'Capacidade: ') : `Passageiros: ${t.passageiros}`).replace(/(\d)-(\w)/g, '$1‑$2')}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
