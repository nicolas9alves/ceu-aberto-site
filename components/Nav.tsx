'use client';

import { useEffect, useRef, useState } from 'react';
import Magnetic from './Magnetic';
import { Icone } from './NavIcons';
import { ripple } from './ripple';

const LINKS = [
  ['Como voa', 'como-voa'],
  ['Tipos', 'tipos'],
  ['Jatos', 'jatos'],
  ['Empresas', 'empresas'],
  ['História', 'historia'],
  ['Curiosidades', 'curiosidades'],
] as const;

const VIDRO = 'border border-white/15 bg-[#070b1a]/70 shadow-[0_8px_30px_rgba(0,0,0,0.28)] backdrop-blur-md';

function Aviao({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M21.5 11.2 14 9 9.5 2.5 8 3l2.2 6.4L5 10.5 3.5 8.7 2.5 9l1.2 3-1.2 3 1-.3 1.5-1.8 5.2 1.1L8 21l1.5.5 4.5-6.5 7.5-2.2c.8-.3.8-1.4 0-1.6Z" />
    </svg>
  );
}

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [claro, setClaro] = useState(false);
  const [ativo, setAtivo] = useState<string | null>(null);
  const [foco, setFoco] = useState<string | null>(null);
  const [ind, setInd] = useState<{ left: number; width: number } | null>(null);
  const lista = useRef<HTMLUListElement>(null);
  const menu = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const abriu = useRef(false);

  useEffect(() => setClaro(document.documentElement.dataset.theme === 'light'), []);

  const alternarTema = () => {
    const novo = claro ? 'dark' : 'light';
    document.documentElement.dataset.theme = novo;
    try { localStorage.setItem('tema', novo); } catch {}
    setClaro(!claro);
  };

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // scrollspy
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtivo(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    LINKS.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onTop = () => window.scrollY < window.innerHeight * 0.5 && setAtivo(null);
    window.addEventListener('scroll', onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onTop); };
  }, []);

  // indicador deslizante
  const alvo = foco ?? ativo;
  useEffect(() => {
    const el = alvo ? lista.current?.querySelector<HTMLElement>(`[data-id="${alvo}"]`) : null;
    setInd(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [alvo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    document.documentElement.style.overflow = open ? 'hidden' : '';
    document.querySelectorAll<HTMLElement>('main, footer').forEach((el) => { el.inert = open; });
    if (open) {
      lenis?.stop();
      menu.current?.querySelector<HTMLElement>('a')?.focus();
      abriu.current = true;
    } else {
      lenis?.start();
      if (abriu.current) botao.current?.focus();
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const cheio = alvo !== null && alvo === ativo;

  return (
    <>
      <header onFocusCapture={() => setHidden(false)} className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-[transform,opacity] duration-500 ${hidden && !open ? '-translate-y-[120%] opacity-0' : ''}`}>
        <nav aria-label="Principal" className="relative flex items-center justify-between px-[5vw] pt-3">
          <a href="#inicio" className={`group pointer-events-auto relative inline-flex h-11 items-center rounded-full pl-11 pr-5 text-[var(--media-tinta)] ${VIDRO}`}>
            <span aria-hidden className="absolute left-4 top-1/2 h-5 w-6 -translate-y-1/2">
              <span className="absolute right-3 top-1/2 h-px w-8 origin-right scale-x-0 bg-gradient-to-l from-[var(--media-acento)] to-transparent opacity-0 transition duration-500 group-hover:scale-x-100 group-hover:opacity-100 group-focus-visible:scale-x-100 group-focus-visible:opacity-100 motion-reduce:hidden" />
              <span className="absolute inset-0 -translate-x-8 opacity-0 transition-[transform,opacity] duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:translate-x-0 motion-reduce:duration-200">
                <Aviao className="size-5 -translate-y-0 -rotate-12 text-[var(--media-acento)] transition-transform duration-500 ease-in-out group-hover:rotate-0 group-focus-visible:rotate-0 motion-reduce:rotate-0" />
              </span>
            </span>
            <span className="display text-[1.55rem] leading-none">
              Céu <em className="text-[var(--media-acento)]">Aberto</em>
            </span>
          </a>

          <ul
            ref={lista}
            onMouseLeave={() => setFoco(null)}
            className={`pointer-events-auto absolute left-1/2 hidden h-11 -translate-x-1/2 items-center gap-1 rounded-full p-1 xl:flex ${VIDRO}`}
          >
            <span
              aria-hidden
              className={`absolute inset-y-1 rounded-full transition-[left,width,background-color,box-shadow,opacity] duration-300 ease-out ${ind ? 'opacity-100' : 'opacity-0'} ${cheio ? 'bg-[var(--media-acento)] shadow-[0_0_20px_rgba(127,160,255,0.55)]' : 'bg-[var(--media-acento)]/25 shadow-[0_0_16px_rgba(127,160,255,0.3)]'}`}
              style={{ left: ind?.left ?? 0, width: ind?.width ?? 0 }}
            />
            {LINKS.map(([t, id]) => (
              <li key={id} data-id={id} className="relative">
                <a
                  href={`#${id}`}
                  aria-current={ativo === id ? 'location' : undefined}
                  onMouseEnter={() => setFoco(id)}
                  onFocus={() => setFoco(id)}
                  onBlur={() => setFoco(null)}
                  onPointerDown={ripple}
                  className={`pill inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[0.95rem] font-medium transition-colors duration-300 ${ativo === id && cheio ? 'text-[#070b1a]' : 'text-[var(--media-tinta)]'}`}
                >
                  <Icone id={id} />
                  {t}
                </a>
              </li>
            ))}
          </ul>

          <div className="pointer-events-auto flex items-center gap-2">
            <Magnetic>
              <button type="button" onClick={alternarTema} aria-pressed={claro} aria-label="Tema claro" onPointerDown={ripple}
                className={`cta pill relative inline-flex size-11 items-center justify-center rounded-full text-[var(--media-tinta)] ${VIDRO}`}>
                <svg viewBox="0 0 24 24" aria-hidden className="i-moon size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" /></svg>
                <svg viewBox="0 0 24 24" aria-hidden className="i-sun size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
              </button>
            </Magnetic>
            <button
              ref={botao}
              type="button"
              onPointerDown={ripple}
              className={`cta pill inline-flex size-11 flex-col items-center justify-center gap-[6px] rounded-full xl:hidden ${VIDRO}`}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className={`h-px w-5 bg-[var(--media-tinta)] transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px w-5 bg-[var(--media-tinta)] transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </nav>
      </header>

      <nav
        ref={menu}
        id="menu-mobile"
        aria-label="Menu"
        className={`fixed inset-0 z-40 flex-col justify-center gap-3 bg-[var(--fundo)] px-[5vw] pt-16 xl:hidden ${open ? 'flex' : 'hidden'}`}
      >
        {LINKS.map(([t, id]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={ativo === id ? 'location' : undefined}
            onClick={() => setOpen(false)}
            className="display inline-flex min-h-14 items-center justify-between rounded-full border border-[var(--tinta)]/20 px-8 text-[clamp(1.9rem,8vw,2.6rem)] leading-none text-[var(--tinta)] transition-colors active:bg-[var(--acento)] active:text-[var(--fundo)]"
          >
            {t}
          </a>
        ))}
      </nav>
    </>
  );
}
