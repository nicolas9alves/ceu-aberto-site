// Um ícone por seção, no mesmo traço (1.5) e tamanho (18px). A animação vive no CSS (.ico-*).
const base = { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
const PLANE = 'M21.5 11.2 14 9 9.5 2.5 8 3l2.2 6.4L5 10.5 3.5 8.7 2.5 9l1.2 3-1.2 3 1-.3 1.5-1.8 5.2 1.1L8 21l1.5.5 4.5-6.5 7.5-2.2c.8-.3.8-1.4 0-1.6Z';

export function Icone({ id }: { id: string }) {
  switch (id) {
    case 'como-voa':
      return (
        <svg {...base} className="ico ico-asa">
          <path d="M4 16c6-1 11-4 17-9-1 5-5 9-11 11l-3 .5z" />
          <path className="fl fl1" d="M1.5 9.5h6" />
          <path className="fl fl2" d="M1.5 13h4" />
        </svg>
      );
    case 'tipos':
      return (
        <svg {...base} className="ico ico-tipos">
          <g className="pl pl1"><path transform="translate(6 6) scale(.5)" d={PLANE} /></g>
          <g className="pl pl2"><path transform="translate(6 6) scale(.5)" d={PLANE} /></g>
          <g className="pl pl3"><path transform="translate(6 6) scale(.5)" d={PLANE} /></g>
        </svg>
      );
    case 'jatos':
      return (
        <svg {...base} className="ico ico-motor">
          <circle cx="12" cy="12" r="8.5" />
          <g className="blades"><path d="M12 12V4.5M12 12l6.5 3.7M12 12l-6.5 3.7" /></g>
          <circle cx="12" cy="12" r="1.2" />
        </svg>
      );
    case 'empresas':
      return (
        <svg {...base} className="ico ico-hangar">
          <path d="M3 20V10.5L12 4l9 6.500V20M2 20h20" />
          <clipPath id="hg"><rect x="8" y="11" width="8" height="9" /></clipPath>
          <g clipPath="url(#hg)"><rect className="porta" x="8" y="11" width="8" height="9" /></g>
        </svg>
      );
    case 'historia':
      return (
        <svg {...base} className="ico ico-relogio">
          <circle cx="12" cy="12" r="8.5" />
          <path className="ponteiro" d="M12 12V6.500" />
          <path d="M12 12l3.2 1.8" />
        </svg>
      );
    default:
      return (
        <svg {...base} className="ico ico-duvida">
          <g className="interrog"><path d="M9 9.5a3 3 0 1 1 4.2 2.7c-.8.400-1.2 1-1.2 1.800" /><path d="M12 17.500v.01" /></g>
        </svg>
      );
  }
}
