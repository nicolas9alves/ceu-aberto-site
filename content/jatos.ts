import type { Jato, JatoEtapa } from './types';

export const JATO_ETAPAS: JatoEtapa[] = [
  { nome: 'Admissão', texto: 'O ventilador da frente puxa o ar para dentro do motor.' },
  { nome: 'Compressão', texto: 'Fileiras de pás comprimem o ar, que fica denso e quente.' },
  { nome: 'Combustão', texto: 'O combustível é injetado e queimado no ar comprimido, gerando gases em alta pressão.' },
  { nome: 'Exaustão', texto: 'Os gases passam por uma turbina, que move o compressor, e saem pelo bocal. Esse jato para trás empurra o avião para frente.' },
];

export const JATOS: Jato[] = [
  {
    nome: 'de Havilland Comet',
    ano: 1949,
    texto: 'Primeiro jato comercial do mundo. Fez o primeiro voo em 1949 e começou a levar passageiros em 1952. Suas janelas quase quadradas causaram falhas por fadiga do metal, e o projeto ensinou a indústria a usar cantos arredondados.',
    alt: 'Jato de Havilland Comet de primeira geração em voo',
  },
  {
    nome: 'Boeing 707',
    ano: 1957,
    texto: 'Fez o primeiro voo comercial em 1958 e abriu a era dos jatos de massa. Com asas enflechadas e quatro motores, cruzava o Atlântico muito mais rápido que os aviões de hélice.',
    alt: 'Boeing 707 de quatro motores decolando',
  },
  {
    nome: 'Concorde',
    ano: 1969,
    texto: 'Fruto de uma parceria entre Reino Unido e França, voou pela primeira vez em 1969 e entrou em serviço em 1976. Cruzava a cerca de duas vezes a velocidade do som, com asa em delta e bico que baixava na decolagem.',
    alt: 'Concorde com asa em delta e bico baixado',
  },
  {
    nome: 'Learjet 23',
    ano: 1963,
    texto: 'Primeiro jato executivo produzido em série. O primeiro voo foi em 1963, e ele mostrou que um jato pequeno e rápido podia servir a empresas e particulares.',
    alt: 'Learjet 23, jato executivo pequeno, em voo',
  },
  {
    nome: 'Messerschmitt Me 262',
    ano: 1944,
    texto: 'Primeiro caça a jato a entrar em combate, na Alemanha, em 1944. Dois motores a jato e asas enflechadas davam a ele velocidade muito maior que a dos caças de hélice da época.',
    alt: 'Caça a jato Messerschmitt Me 262 em voo',
  },
];
