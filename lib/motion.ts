// Movimento guiado pela rolagem ou pelo usuário continua com "reduzir movimento".
// Só o movimento autônomo (loops, deriva grande, entradas longas) é desligado.
export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** deslocamento de entrada: some com "reduzir movimento" e fica só no fade */
export const dy = (n: number) => (prefersReduced() ? 0 : n);
