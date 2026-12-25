import React from 'react';
import {
  generateColectividad,
  renderColectividadSvg,
} from '@/src/forma/colectividad/engine';
import type { ColectividadConfig } from '@/src/forma/core/types';

export function CuratedColectividad({
  config,
  idPrefix = 'curated',
  className,
  ariaLabel = 'Composición modular curada de enne / Colectividad',
}: {
  config: ColectividadConfig;
  idPrefix?: string;
  className?: string;
  ariaLabel?: string;
}) {
  const result = generateColectividad(config, { candidates: 6 });
  const svg = renderColectividadSvg(result, idPrefix);

  return (
    <div
      className={className}
      role="img"
      aria-label={ariaLabel}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
