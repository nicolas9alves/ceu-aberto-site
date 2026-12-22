'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { dy } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

/** Títulos marcados com data-revela entram com um fade curto, sem trocar nenhuma letra. */
export default function Revela() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-revela]').forEach((el) => {
        gsap.from(el, { opacity: 0, y: dy(24), duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
    });
    return () => ctx.revert();
  }, []);
  return null;
}
