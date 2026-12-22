export type ForcaId = 'sustentacao' | 'peso' | 'tracao' | 'arrasto';

export interface Forca { id: ForcaId; nome: string; texto: string }
export interface Parte { nome: string; texto: string }
export interface Tipo {
  slug: string;
  nome: string;
  frase: string;
  passageiros: string;
  exemplos: string;
  alt: string;
}
export interface Empresa { nome: string; origem: string; texto: string }
export interface Marco { ano: number; titulo: string; texto: string }
export interface Curiosidade { pergunta: string; resposta: string }
export interface JatoEtapa { nome: string; texto: string }
export interface Jato { nome: string; ano: number; texto: string; alt: string }
