import type { Tipo } from './types';

export const TIPOS: Tipo[] = [
  {
    slug: 'corredor-unico',
    nome: 'Corredor único',
    frase: 'O ônibus do céu. Faz a maior parte dos voos do mundo, como São Paulo a Rio ou Lisboa a Paris.',
    passageiros: 'de 120 a 240',
    exemplos: 'Airbus A320neo, Boeing 737 MAX',
    alt: 'Jato bimotor de corredor único subindo após a decolagem',
  },
  {
    slug: 'widebody',
    nome: 'Fuselagem larga',
    frase: 'Dois corredores e tanques enormes. Feito para cruzar oceanos sem escala.',
    passageiros: 'de 250 a mais de 500',
    exemplos: 'Boeing 787, Airbus A350, Boeing 777',
    alt: 'Jato de dois corredores voando acima das nuvens ao pôr do sol',
  },
  {
    slug: 'regional',
    nome: 'Jato regional',
    frase: 'Menor e econômico, leva voos diretos para cidades médias que não encheriam um avião grande.',
    passageiros: 'de 70 a 146',
    exemplos: 'Embraer E175, Embraer E195-E2',
    alt: 'Jato regional taxiando num aeroporto com morros verdes ao fundo',
  },
  {
    slug: 'turbohelice',
    nome: 'Turbo-hélice',
    frase: 'Hélice movida por turbina. Em trechos curtos gasta menos que um jato e opera em pistas menores.',
    passageiros: 'de 40 a 90',
    exemplos: 'ATR 72, De Havilland Dash 8',
    alt: 'Turbo-hélice de asa alta pousando numa pista',
  },
  {
    slug: 'cargueiro',
    nome: 'Cargueiro',
    frase: 'Sem janelas nem poltronas. Alguns abrem o nariz inteiro para receber cargas compridas.',
    passageiros: 'carga: mais de 130 toneladas no 747-8F',
    exemplos: 'Boeing 747-8F, Boeing 777F',
    alt: 'Cargueiro de quatro motores sendo carregado à noite com paletes',
  },
  {
    slug: 'executivo',
    nome: 'Executivo',
    frase: 'Jatos particulares. Os menores fazem voos regionais, e os maiores cruzam oceanos sem escala.',
    passageiros: 'de 4 a 19',
    exemplos: 'Embraer Phenom 300, Gulfstream G700',
    alt: 'Jato executivo estacionado com a escada aberta',
  },
];
