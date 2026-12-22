'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReduced } from '@/lib/motion';
import Magnetic from './Magnetic';
import { ripple } from './ripple';

gsap.registerPlugin(ScrollTrigger);

export default function Final() {
  const root = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const rm = prefersReduced();
    const v = vid.current!;
    if (!rm) v.src = `/media/horizonte-${window.innerWidth < 769 ? 1080 : 1920}.mp4`;
    const ctx = gsap.context(() => {
      gsap.from('.fim-line > span', { ...(rm ? { opacity: 0, duration: 0.9 } : { yPercent: 115, duration: 1.3, ease: 'expo.out' }), stagger: 0.14, scrollTrigger: { trigger: root.current, start: 'top 50%', once: true } });
      if (!rm) ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? v.play().catch(() => {}) : v.pause()) });
    }, root);
    return () => ctx.revert();
  }, []);

  const [voando, setVoando] = useState(false);
  const subir = () => {
    setVoando(true);
    setTimeout(() => window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' }), prefersReduced() ? 0 : 380);
    setTimeout(() => setVoando(false), 1600);
  };

  return (
    <footer ref={root} className="relative z-10 flex min-h-svh flex-col justify-between overflow-hidden bg-[#070b1a]">
      <video ref={vid} className="absolute inset-0 h-full w-full object-cover brightness-[1.2]" poster="/media/horizonte-poster.webp" muted loop playsInline preload="metadata" aria-hidden />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#070b1a,transparent_35%,transparent_55%,#070b1a)]" />

      <div className="relative px-[5vw] pt-[22vh]">
        <p className="display text-[clamp(4rem,10.5vw,10.5rem)] text-[var(--media-tinta)]">
          <span className="fim-line mask"><span>O céu</span></span>
          <span className="fim-line mask md:pl-[14vw]"><span className="italic text-[var(--media-acento)]">continua aberto.</span></span>
        </p>
        <Magnetic className="mt-10"><button type="button" onClick={subir} onPointerDown={ripple} className="cta pill inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--media-tinta)]/40 px-6 text-[1.125rem] text-[var(--media-tinta)] transition-colors hover:border-[var(--media-acento)] hover:text-[var(--media-acento)]">
          Voltar ao topo
          <span aria-hidden className="relative block size-5">
            <span className={`absolute left-1/2 top-full h-10 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-[var(--media-acento)] to-transparent transition-[transform,opacity] duration-500 ${voando ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`} />
            <svg viewBox="0 0 24 24" className={`absolute inset-0 -rotate-45 transition-[transform,opacity] duration-500 ease-in motion-reduce:translate-y-0 ${voando ? '-translate-y-10 opacity-0 motion-reduce:opacity-0' : 'translate-y-0 opacity-100'}`} fill="currentColor"><path d="M21.5 11.2 14 9 9.5 2.5 8 3l2.2 6.4L5 10.5 3.5 8.7 2.5 9l1.2 3-1.2 3 1-.3 1.5-1.8 5.2 1.1L8 21l1.5.5 4.5-6.5 7.5-2.2c.8-.3.8-1.4 0-1.6Z" /></svg>
          </span>
        </button></Magnetic>
      </div>

      <div className="relative flex flex-col gap-3 px-[5vw] pb-8 pt-24 text-[1rem] leading-relaxed text-[var(--media-tinta)]/80 md:flex-row md:justify-between">
        <p className="max-w-[44rem]">
          Vídeos do Pexels, sob a Pexels License. Imagens geradas com IA (Google Gemini) para este projeto.
        </p>
        <p suppressHydrationWarning>Céu Aberto, {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
