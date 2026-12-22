import type { Empresa } from './types';

export const FABRICANTES: Empresa[] = [
  { nome: 'Boeing', origem: 'Estados Unidos, 1916', texto: 'Criou o 747, o primeiro jumbo, que voou em 1969 e ficou conhecido como a Rainha dos Céus. O 737 é um dos aviões comerciais mais vendidos da história.' },
  { nome: 'Airbus', origem: 'Europa, 1970', texto: 'Consórcio europeu com sede em Toulouse, na França. Construiu o A380, o maior avião de passageiros já feito, e a família A320, presente em quase todo aeroporto do planeta.' },
  { nome: 'Embraer', origem: 'Brasil, 1969', texto: 'Nascida em São José dos Campos, virou a terceira maior fabricante de jatos comerciais do mundo. Seus E-Jets voam em dezenas de países e o cargueiro militar C-390 é exportado para a Europa.' },
];

export const COMPANHIAS: Empresa[] = [
  { nome: 'Emirates', origem: 'Dubai', texto: 'A maior operadora do A380 do mundo, com mais de cem unidades. Transformou Dubai num dos maiores pontos de conexão entre continentes.' },
  { nome: 'Singapore Airlines', origem: 'Singapura', texto: 'Fez o primeiro voo comercial do A380, em 2007, e opera uma das rotas mais longas do mundo: de Singapura a Nova York, com cerca de 18 horas sem escala.' },
  { nome: 'Qatar Airways', origem: 'Catar', texto: 'Eleita várias vezes a melhor companhia aérea do mundo pelo prêmio Skytrax, votado por passageiros.' },
  { nome: 'ANA', origem: 'Japão', texto: 'Primeira companhia a voar o Boeing 787 Dreamliner com passageiros, em 2011.' },
  { nome: 'LATAM', origem: 'Brasil e Chile', texto: 'Nasceu da fusão entre a chilena LAN e a brasileira TAM, em 2012. É o maior grupo aéreo da América Latina.' },
  { nome: 'Azul', origem: 'Brasil, 2008', texto: 'Apostou em jatos Embraer e turbo-hélices ATR para levar voos a cidades do interior que antes não tinham ligação aérea.' },
];
