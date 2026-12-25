import React from 'react';

export type SymbolicIconName =
  | 'modelos'
  | 'forma'
  | 'comunidad'
  | 'datos'
  | 'codigo'
  | 'investigacion';

export interface SymbolicIconProps {
  name: SymbolicIconName;
  size?: number | string;
  className?: string;
  title?: string;
}

const SYMBOLIC_LABELS: Record<SymbolicIconName, string> = {
  modelos: 'Modelos',
  forma: 'Forma',
  comunidad: 'Comunidad',
  datos: 'Datos',
  codigo: 'Código',
  investigacion: 'Investigación',
};

export function getSymbolicIconSvgString(name: SymbolicIconName, color = '#181818', size = 100): string {
  let inner = '';
  switch (name) {
    case 'modelos':
      inner = `<path d="M5 95 V50 A45 45 0 0 1 95 50 V95 H72.5 V50 A22.5 22.5 0 0 0 27.5 50 V95Z" fill="${color}"/>`;
      break;
    case 'forma':
      inner = `<path fill="${color}" fill-rule="evenodd" d="M5 5 H95 V95 H5Z M50 24.286 A25.714 25.714 0 1 0 50 75.714 A25.714 25.714 0 1 0 50 24.286Z"/>`;
      break;
    case 'comunidad':
      inner = `<defs><mask id="cm-${name}"><rect width="100" height="100" fill="white"/><path d="M50 29.875 A27 27 0 0 1 50 70.125 A27 27 0 0 1 50 29.875Z" fill="black"/></mask></defs><g mask="url(#cm-${name})" fill="${color}"><circle cx="32" cy="50" r="27"/><circle cx="68" cy="50" r="27"/></g>`;
      break;
    case 'datos':
      inner = `<rect x="5" y="5" width="42" height="42" fill="${color}"/><rect x="53" y="53" width="42" height="42" fill="${color}"/><circle cx="74" cy="26" r="21" fill="${color}"/><circle cx="26" cy="74" r="21" fill="${color}"/>`;
      break;
    case 'codigo':
      inner = `<path fill="${color}" fill-rule="evenodd" d="M5 5 H95 V65 H65 V95 H5Z M22 23 H39 L66 50 L39 77 H22 L49 50Z"/><rect x="71" y="71" width="24" height="24" fill="${color}"/>`;
      break;
    case 'investigacion':
      inner = `<path d="M5 95 V50 A45 45 0 0 1 95 50 V95 H75 V50 A25 25 0 0 0 25 50 V95Z" fill="${color}"/><circle cx="50" cy="65" r="15" fill="${color}"/>`;
      break;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">${inner}</svg>`;
}

export function SymbolicIcon({ name, size = 48, className, title }: SymbolicIconProps) {
  const maskId = `symbolic-comunidad-mask-${React.useId().replace(/:/g, '')}`;
  const label = title ?? SYMBOLIC_LABELS[name];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={label}
    >
      {name === 'modelos' && (
        <path
          d="M5 95 V50 A45 45 0 0 1 95 50 V95 H72.5 V50 A22.5 22.5 0 0 0 27.5 50 V95Z"
          fill="currentColor"
        />
      )}
      {name === 'forma' && (
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M5 5 H95 V95 H5Z M50 24.286 A25.714 25.714 0 1 0 50 75.714 A25.714 25.714 0 1 0 50 24.286Z"
        />
      )}
      {name === 'comunidad' && (
        <>
          <defs>
            <mask id={maskId}>
              <rect width="100" height="100" fill="white" />
              <path
                d="M50 29.875 A27 27 0 0 1 50 70.125 A27 27 0 0 1 50 29.875Z"
                fill="black"
              />
            </mask>
          </defs>
          <g mask={`url(#${maskId})`} fill="currentColor">
            <circle cx="32" cy="50" r="27" />
            <circle cx="68" cy="50" r="27" />
          </g>
        </>
      )}
      {name === 'datos' && (
        <g fill="currentColor">
          <rect x="5" y="5" width="42" height="42" />
          <rect x="53" y="53" width="42" height="42" />
          <circle cx="74" cy="26" r="21" />
          <circle cx="26" cy="74" r="21" />
        </g>
      )}
      {name === 'codigo' && (
        <g fill="currentColor">
          <path
            fillRule="evenodd"
            d="M5 5 H95 V65 H65 V95 H5Z M22 23 H39 L66 50 L39 77 H22 L49 50Z"
          />
          <rect x="71" y="71" width="24" height="24" />
        </g>
      )}
      {name === 'investigacion' && (
        <g fill="currentColor">
          <path d="M5 95 V50 A45 45 0 0 1 95 50 V95 H75 V50 A25 25 0 0 0 25 50 V95Z" />
          <circle cx="50" cy="65" r="15" />
        </g>
      )}
    </svg>
  );
}
