'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FORCAS } from '@/content/forcas';
import { dy, prefersReduced } from '@/lib/motion';


gsap.registerPlugin(ScrollTrigger);

export default function Voo() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const rm = prefersReduced();
    const ctx = gsap.context(() => {
      gsap.from('.voo-line > span', {
        ...(rm ? { opacity: 0, duration: 0.8 } : { yPercent: 115, duration: 1.2, ease: 'expo.out' }), stagger: 0.12,
        scrollTrigger: { trigger: '.voo-title', start: 'top 90%', once: true },
      });

      const n = FORCAS.length;
      gsap.set('.forca', { opacity: 0, y: dy(40) });
      gsap.set('.forca-0', { opacity: 1, y: 0 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.forcas-track', start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      });
      if (!rm) tl.fromTo('.forcas-img', { scale: 1.08, xPercent: 2 }, { scale: 1.04, xPercent: -2, duration: n }, 0);
      else tl.to({}, { duration: n }, 0);
      for (let i = 0; i < n; i++) {
        if (i > 0) tl.fromTo(`.forca-${i}`, { opacity: 0, y: dy(40) }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, i);
        if (i < n - 1) tl.to(`.forca-${i}`, { opacity: 0, y: dy(-40), duration: 0.25, ease: 'power2.in' }, i + 0.72);
        tl.to(`.marca-${i}`, { opacity: 1, duration: 0.15 }, i).to(`.marca-${i}`, { opacity: 0.35, duration: 0.15 }, i + 0.85);
      }
      gsap.set('.marca', { opacity: 0.35 });
      gsap.fromTo('.marcas', { opacity: 0 }, { opacity: 1, scrollTrigger: { trigger: '.forcas-track', start: 'top 20%', end: 'top top', scrub: true } });
      gsap.set('.marca-0', { opacity: 1 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="como-voa" className="relative z-10 -mt-[100svh] bg-[var(--fundo)]">
      {/* primeira tela: o cartão do hero ocupa o lado direito (desktop) ou o topo (mobile) */}
      <div className="voo-title relative flex min-h-svh flex-col justify-end gap-[4vh] px-[5vw] pb-[12vh] md:w-[50%]">
        <h2 className="display relative z-10 text-[clamp(4.4rem,11vw,11rem)] text-[var(--tinta)]">
          <span className="voo-line mask"><span>Como um</span></span>
          <span className="voo-line mask"><span>avião <em className="text-[var(--acento)]">voa</em></span></span>
        </h2>
        <p className="max-w-[28rem] text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--tinta)]/80">
          Quatro forças brigam o tempo todo. Quando uma vence, o avião sobe.
        </p>
      </div>

      <div className="forcas-track relative h-[420vh]">
        <div className="forcas-stage sticky top-0 h-svh w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="forcas-img absolute inset-0 h-full w-full object-cover" src="/img/gen/como-voa.webp" alt="Asa de avião acima das nuvens à noite, com o fluxo de ar enrolando na ponta" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(7,11,26,0.85),rgba(7,11,26,0.4)_42%,transparent_70%),linear-gradient(to_top,#070b1a,rgba(7,11,26,0.4)_14%,transparent_32%),linear-gradient(to_bottom,#070b1a,transparent_18%)]" />

          <ol className="marcas absolute bottom-[8vh] left-[5vw] z-10 flex gap-6 text-[clamp(1rem,1.2vw,1.15rem)] font-medium md:bottom-auto md:left-auto md:right-[5vw] md:top-[7vh] md:flex-col md:items-end md:gap-3" aria-hidden>
            {FORCAS.map((f, i) => (
              <li key={f.id} className={`marca marca-${i} text-[var(--media-tinta)]`}>{f.nome}</li>
            ))}
          </ol>

          {FORCAS.map((f, i) => (
            <div key={f.id} className={`forca forca-${i} absolute left-[5vw] top-[14vh] z-10 w-[min(90vw,38rem)] md:top-1/2 md:-translate-y-1/2`}>
              <h3 className="display text-[clamp(4.2rem,10vw,9.5rem)] text-[var(--media-tinta)]">
                {f.nome}
              </h3>
              <p className="mt-6 text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--media-tinta)]">{f.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
