'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { dy, prefersReduced } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

const CLIPS = ['noite', 'horizonte'] as const;

// cada passo tem uma posição própria e um tempo [entra, sai] na linha do tempo (0 a 1)
const BEATS = [
  { at: [0, 0.2], pos: 'right-[5vw] top-[17vh] w-[min(90vw,30rem)] text-right md:top-[18vh]', text: 'Como uma máquina de centenas de toneladas atravessa o oceano no ar.' },
  { at: [0.2, 0.37], pos: 'left-[5vw] top-[16vh] w-[min(90vw,38rem)] md:top-[28vh]', text: 'Dezenas de toneladas de metal e gente, *sustentadas só pelo ar*.' },
  { at: [0.39, 0.6], pos: 'left-[5vw] top-[56vh] w-[min(90vw,36rem)] md:left-[8vw] md:top-[58vh]', text: 'Onze mil metros acima de tudo isso, a cabine segue calma.' },
  { at: [0.61, 0.73], pos: 'left-[5vw] top-[16vh] w-[min(90vw,40rem)] md:left-[8vw] md:top-[24vh]', text: 'Lá em cima, a cabine simula apenas *2.000 metros* de altitude.' },
  { at: [0.74, 0.9], pos: 'left-[5vw] top-[60vh] w-[min(90vw,38rem)] md:left-[8vw] md:top-[64vh]', text: 'A física que segura o avião é mais simples do que parece.' },
] as const;

export default function Hero() {
  const track = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const title = useRef<HTMLDivElement>(null);
  const altEl = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const rm = prefersReduced();
    const small = window.matchMedia('(max-width: 768px)').matches;
    const els = vids.current as HTMLVideoElement[];
    const carregar = (i: number) => {
      if (els[i].getAttribute('src')) return;
      els[i].src = `/media/${CLIPS[i]}-${small ? 1080 : 1920}.mp4`;
      els[i].load();
    };
    carregar(0);

    const ctx = gsap.context(() => {
      gsap.from('.hero-line > span', rm ? { opacity: 0, duration: 0.9, stagger: 0.14, delay: 0.25 } : { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.14, delay: 0.25 });
      gsap.from('.hero-meta', { opacity: 0, y: 12, duration: 1, delay: 1.1, ease: 'power2.out' });
      gsap.set('.beat', { opacity: 0, y: dy(28) });
      gsap.set('.beat-0', { opacity: 1, y: 0 });
      gsap.set(els.slice(1), { opacity: 0 });
      gsap.set('.hero-concorde', { opacity: 0 });

      const st = CLIPS.map(() => ({ t: 0, cur: 0 }));
      const tick = () => {
        els.forEach((v, i) => {
          const d = v.duration;
          if (!d || v.seeking) return;
          st[i].cur += (st[i].t * d - st[i].cur) * 0.2;
          if (Math.abs(v.currentTime - st[i].cur) > 0.012) v.currentTime = Math.min(st[i].cur, d - 0.05);
        });
      };
      gsap.ticker.add(tick);

      const alt = { v: 0 };
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: track.current, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onUpdate: (self) => { if (self.progress > 0.25) carregar(1); } },
      });
      tl.to(st[0], { t: 1, duration: 0.5 }, 0)
        .to(st[1], { t: 1, duration: 0.3 }, 0.38)
        .to(els[1], { opacity: 1, duration: 0.08 }, 0.38)
        .to('.hero-concorde', { opacity: 1, duration: 0.1 }, 0.64)
        
        .to(title.current, { yPercent: dy(-35), opacity: 0, filter: rm ? 'none' : 'blur(18px)', duration: 0.07, ease: 'power2.in' }, 0.02)
        .to(alt, { v: 11000, duration: 0.8, onUpdate: () => { if (altEl.current) altEl.current.textContent = (Math.round(alt.v / 100) * 100).toLocaleString('pt-BR'); } }, 0)
        ;
      if (!rm) tl.fromTo(els, { scale: 1.12 }, { scale: 1, duration: 0.8 }, 0);
      BEATS.forEach((b, i) => {
        if (i > 0) tl.fromTo(`.beat-${i}`, { opacity: 0, y: dy(28) }, { opacity: 1, y: 0, duration: 0.03 }, b.at[0]);
        tl.to(`.beat-${i}`, { opacity: 0, y: dy(-24), duration: 0.03 }, b.at[1] - 0.03);
      });
      tl.to('.hero-scrim', { opacity: 0, duration: 0.1 }, 0.84)
        .to(card.current, {
        clipPath: () => (window.innerWidth < 769 ? 'inset(9% 5% 50% 5% round 22px)' : 'inset(12% 5% 12% 50% round 30px)'),
        duration: 0.16,
        ease: 'power2.inOut',
      }, 0.84);
      return () => gsap.ticker.remove(tick);
    }, track);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={track} id="inicio" className="hero-track relative z-20 h-[360vh]" aria-label="Abertura">
      <div className="hero-stage sticky top-0 h-svh w-full overflow-hidden">
        <div ref={card} className="absolute inset-0 bg-[#070b1a] [backface-visibility:hidden]" style={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}>
          {CLIPS.map((c, i) => (
            <video
              key={c}
              ref={(el) => { vids.current[i] = el; }}
              className={`absolute inset-0 h-full w-full object-cover ${i === 0 ? 'brightness-[1.25]' : i === 1 ? 'brightness-[1.2] object-[30%_50%]' : ''}`}
              poster={i === 0 ? '/media/hero-poster.webp' : undefined}
              muted
              playsInline
              preload={i === 0 ? 'auto' : 'metadata'}
              aria-hidden
            />
          ))}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-concorde absolute inset-0 h-full w-full object-cover object-[50%_30%]" src="/img/gen/concorde.webp" alt="" aria-hidden />
          <div className="hero-scrim absolute inset-0 bg-[linear-gradient(to_top,#070b1a_2%,rgba(7,11,26,0.35)_28%,rgba(7,11,26,0)_55%),linear-gradient(to_bottom,rgba(7,11,26,0.45),transparent_30%)]" />
        </div>

        <div ref={title} className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-[5vw] pb-[4vh]">
          <h1 className="display text-[clamp(6rem,36vw,19rem)] text-[var(--media-tinta)] md:text-[clamp(5.5rem,24vw,19rem)]">
            <span className="hero-line mask"><span>Céu</span></span>
            <span className="hero-line mask pl-[9vw] md:pl-[22vw]"><span className="italic text-[var(--media-acento)]">Aberto</span></span>
          </h1>
        </div>

        <div className="hero-meta tnum absolute right-[5vw] top-[11vh] z-10 text-right text-sm text-[var(--media-tinta)]/85">
          <span aria-hidden className="mr-3 inline-block h-7 w-2.5 align-middle opacity-60 [background:repeating-linear-gradient(to_bottom,var(--media-tinta)_0_1px,transparent_1px_6px)]" />
          <span ref={altEl} className="text-2xl text-[var(--media-acento)]">0</span> m
        </div>

        {BEATS.map((b, i) => (
          <div key={i} className={`beat beat-${i} absolute z-10 ${b.pos}`}>
            <div className="absolute -inset-x-[8vw] -inset-y-[6vh] -z-10 bg-[radial-gradient(closest-side,rgba(7,11,26,0.9),rgba(7,11,26,0.6)_60%,transparent)]" />
            <p className="display text-balance text-[clamp(2.1rem,4.4vw,4.4rem)] leading-[1.02] text-[var(--media-tinta)] [text-shadow:0_2px_24px_rgba(7,11,26,0.8)]">
              {b.text.split('*').map((part, k) => (k % 2 ? <em key={k} className="text-[var(--media-acento)]">{part}</em> : part))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
