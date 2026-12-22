import { describe, expect, it } from 'vitest';
import { FORCAS } from '../../content/forcas';
import { PARTES } from '../../content/partes';
import { TIPOS } from '../../content/tipos';
import { FABRICANTES, COMPANHIAS } from '../../content/empresas';
import { MARCOS } from '../../content/historia';
import { CURIOSIDADES } from '../../content/curiosidades';
import { JATO_ETAPAS, JATOS } from '../../content/jatos';

function textos(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(textos);
  if (v && typeof v === 'object') return Object.values(v).flatMap(textos);
  return [];
}

describe('conteúdo', () => {
  it('tem as quantidades esperadas', () => {
    expect(FORCAS).toHaveLength(4);
    expect(TIPOS).toHaveLength(6);
    expect(CURIOSIDADES).toHaveLength(8);
    expect(JATO_ETAPAS).toHaveLength(4);
    expect(JATOS.length).toBeGreaterThanOrEqual(5);
    expect(PARTES.length).toBeGreaterThan(0);
    expect(FABRICANTES.length).toBeGreaterThan(0);
    expect(COMPANHIAS.length).toBeGreaterThan(0);
  });

  it('marcos estão ordenados por ano', () => {
    const anos = MARCOS.map((m) => m.ano);
    expect(anos).toEqual([...anos].sort((a, b) => a - b));
  });

  it('sem travessões nem emojis', () => {
    const todos = textos([FORCAS, PARTES, TIPOS, FABRICANTES, COMPANHIAS, MARCOS, CURIOSIDADES, JATO_ETAPAS, JATOS]);
    expect(todos.length).toBeGreaterThan(50);
    for (const t of todos) {
      expect(/[—–]/.test(t), t).toBe(false);
      expect(/\p{Extended_Pictographic}/u.test(t), t).toBe(false);
    }
  });
});
