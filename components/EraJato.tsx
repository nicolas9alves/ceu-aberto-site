import { JATOS, JATO_ETAPAS } from '@/content/jatos';

const concorde = JATOS.find((j) => j.nome === 'Concorde')!;

export default function EraJato() {
  return (
    <section id="jatos" className="relative z-10 bg-[var(--fundo)] px-[5vw] py-[16vh]">
      <div className="grid gap-[8vh] md:grid-cols-12 md:items-end md:gap-x-[4vw]">
        <div className="md:col-span-7">
          <h2 data-revela className="display text-[clamp(4.4rem,11vw,11rem)] text-[var(--tinta)]">
            A era <em className="text-[var(--acento)]">do jato</em>
          </h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brilha mt-[6vh] aspect-[16/10] w-full rounded-[14px] object-cover" src="/img/gen/motor-jato.webp" alt="Entrada de ar de um motor turbofan em close, à noite" loading="lazy" />
        </div>
        <ol className="space-y-7 md:col-span-5">
          {JATO_ETAPAS.map((e) => (
            <li key={e.nome} className="glow border-t border-[var(--tinta)]/20 p-4">
              <h3 className="display text-[clamp(2.4rem,3.6vw,3.6rem)] text-[var(--acento)]">{e.nome}</h3>
              <p className="mt-2 text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--tinta)]">{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-[16vh] grid gap-[6vh] md:grid-cols-12 md:items-center md:gap-x-[4vw]">
        <div className="md:col-span-5 md:col-start-1 md:row-start-1 md:pr-[2vw]">
          <h3 className="display text-[clamp(3.4rem,6vw,6rem)] text-[var(--tinta)]">Concorde, <em className="text-[var(--acento)]">{concorde.ano}</em></h3>
          <p className="mt-5 max-w-[30rem] text-[clamp(1.125rem,1.35vw,1.35rem)] leading-relaxed text-[var(--tinta)]">{concorde.texto}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="brilha aspect-[16/10] w-full rounded-[14px] object-cover md:col-span-7 md:col-start-6 md:row-start-1" src="/img/gen/concorde.webp" alt="Concorde ao entardecer, em grande altitude" loading="lazy" />
      </div>
    </section>
  );
}
