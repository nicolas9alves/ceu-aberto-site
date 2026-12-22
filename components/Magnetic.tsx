'use client';

import { useRef } from 'react';
import gsap from 'gsap';

export default function Magnetic({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = () => window.matchMedia('(pointer: fine)').matches;

  const mover = (e: React.PointerEvent) => {
    if (!fine()) return;
    const r = ref.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    gsap.to(ref.current, { x: dx * 0.22, y: dy * 0.3, duration: 0.3, ease: 'power3.out' });
  };
  const sair = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });

  return (
    <span ref={ref} onPointerMove={mover} onPointerLeave={sair} className={`inline-block ${className}`}>
      {children}
    </span>
  );
}
