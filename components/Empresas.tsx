'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FABRICANTES, COMPANHIAS } from '@/content/empresas';
import { dy } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

const RECUO = ['md:ml-0', 'md:ml-[12%]', 'md:ml-[4%]'];

function Companhia({ nome, origem, texto }: { nome: string; origem: string; texto: string }) {
  const [aberta, setAberta] = useState(false);
  const regra = 'grid-rows-[1fr] [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr]';
  return (
    <li className="emp-item glow group border-t border-[var(--tinta)]/15 px-3 py-5">
      <button type="button" aria-expanded={aberta} onClick={() => setAberta((a) => !a)} className="flex w-full flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-left">
        <span className="display text-[clamp(2.4rem,4.6vw,4.6rem)] text-[var(--tinta)] transition-colors duration-500 group-hover:text-[var(--acento)]">{nome}</span>
        <span className="text-[clamp(1.0625rem,1.2vw,1.2rem)] text-[var(--tinta)]/80">{origem}</span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-500 ${aberta ? 'grid-rows-[1fr]' : regra}`}>
        <p className="overflow-hidden text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--tinta)] md:max-w-[46rem]"><span className="block pt-3">{texto}</span></p>
      </div>
    </li>
  );
}

export default function Empresas() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.emp-item').forEach((el) => {
        gsap.from(el, { opacity: 0, y: dy(40), duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="empresas" className="relative z-10 bg-[var(--fundo)] px-[5vw] py-[16vh]">
      <h2 data-revela className="display text-[clamp(4.4rem,11vw,11rem)] text-[var(--tinta)]">
        Quem faz, <em className="text-[var(--acento)]">quem voa</em>
      </h2>

      <ul className="mt-[10vh] flex flex-col gap-[7vh]">
        {FABRICANTES.map((f, i) => (
          <li key={f.nome} className={`emp-item glow group -m-4 p-4 md:max-w-[82%] ${RECUO[i % 3]}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:gap-[4vw]">
              <h3 className="display text-[clamp(4rem,9vw,9rem)] text-[var(--tinta)] transition-colors duration-500 group-hover:text-[var(--acento)] md:w-[48%] md:shrink-0">{f.nome}</h3>
              <div className="text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--tinta)]">
                <p className="font-medium text-[var(--acento)]">{f.origem}</p>
                <p className="mt-2 max-w-[34rem]">{f.texto}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="display mt-[16vh] text-[clamp(3rem,6vw,6rem)] text-[var(--tinta)]">Companhias aéreas</h3>
      <ul className="mt-8 border-b border-[var(--tinta)]/15">
        {COMPANHIAS.map((c) => (
          <Companhia key={c.nome} nome={c.nome} origem={c.origem} texto={c.texto} />
        ))}
      </ul>
    </section>
  );
}
