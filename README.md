# Céu Aberto

Site educativo sobre aviação, em que a rolagem conduz o voo: os vídeos avançam e voltam com o scroll, o altímetro sobe até 11 mil metros e o texto entra em cada etapa.

**[Ver no ar](https://ceu-aberto-seven.vercel.app)**

![Abertura do site, com um avião em voo noturno](docs/img/abertura.webp)

| As quatro forças | Celular |
|---|---|
| ![Seção que explica as forças do voo](docs/img/forcas.webp) | ![Abertura no celular](docs/img/celular.webp) |

## Conteúdo

Como um avião voa, tipos de avião, era do jato, fabricantes e companhias, linha do tempo e curiosidades. Os textos ficam em `content/`, separados dos componentes.

## Como funciona

- **Next.js 15, React 19 e TypeScript**, exportado como site estático.
- **GSAP ScrollTrigger** liga a posição da rolagem ao tempo dos vídeos e às animações. O tempo é suavizado a cada quadro para o vídeo não pular.
- **Lenis** suaviza a rolagem; **Tailwind CSS 4** cuida do estilo.

Duas decisões que valem explicar:

- **Vídeo no lugar de 3D.** A primeira ideia era uma cena 3D em tempo real. Ela foi testada e trocada por vídeos, que ficaram mais realistas e evitam renderizar 3D no celular.
- **Vídeos com todos os quadros completos (all-intra).** Num vídeo comum, voltar a rolagem obriga o navegador a reconstruir quadros a partir dos anteriores. Com todos completos, ele vai direto ao ponto. O custo é um arquivo maior, por isso o celular recebe uma versão menor e o segundo vídeo só carrega quando a pessoa avança.

## Acessibilidade

- Com "reduzir movimento" ligado no sistema, saem os movimentos automáticos e os deslocamentos de entrada; o conteúdo continua todo disponível.
- Tema claro e escuro, que segue o sistema e guarda a escolha.

## Rodar

```bash
npm ci
npm run dev       # http://localhost:3000
```

## Testes

```bash
npm test                          # conteúdo (Vitest)
npx playwright install chromium   # só na primeira vez
npm run e2e                       # navegador (Playwright)
```

Os testes de navegador conferem rolagem horizontal em vários tamanhos de tela, menu do celular, erros no console, movimento reduzido, tema, âncoras e texto alternativo das imagens. Tudo roda a cada push no GitHub Actions.

## Limitações

- Os vídeos em 1080p somam cerca de 15 MB, o que pesa em conexão lenta.
- Os textos ainda não citam as fontes de cada dado.

## Créditos e uso de IA

- Vídeos do Pexels e imagens geradas com IA (Google Gemini). Lista em [public/media/CREDITS.md](public/media/CREDITS.md).
- O código foi escrito com o Claude Code, sob minha direção.

## Autor

Nícolas Alves. Código sob licença [MIT](LICENSE); os vídeos seguem a licença do Pexels.
