import type { Forca } from './types';

export const FORCAS: Forca[] = [
  {
    id: 'sustentacao',
    nome: 'Sustentação',
    texto:
      'A asa é curvada e levemente inclinada. Ao cortar o ar, ela desvia uma enorme massa de ar para baixo, e o ar empurra a asa para cima na mesma medida. A pressão em cima da asa fica menor que embaixo. Quanto mais rápido o avião, mais sustentação.',
  },
  {
    id: 'peso',
    nome: 'Peso',
    texto:
      'A gravidade puxando tudo: estrutura, combustível, passageiros e bagagem. Um Airbus A380 cheio pode decolar com até 575 toneladas. Por isso cada voo é calculado: o peso define a velocidade de decolagem e quanto de pista será necessário.',
  },
  {
    id: 'tracao',
    nome: 'Tração',
    texto:
      'Quem empurra o avião para frente são os motores. Num turbofan, a maior parte do empurrão vem do grande ventilador da frente, que joga ar para trás em volta do núcleo do motor. Nos turbo-hélices, é a hélice que faz esse trabalho.',
  },
  {
    id: 'arrasto',
    nome: 'Arrasto',
    texto:
      'A resistência do ar contra o avião. Fuselagem lisa, asas finas e as pontas de asa viradas para cima (os winglets) existem para reduzir o arrasto, o que economiza combustível em cada quilômetro.',
  },
];
