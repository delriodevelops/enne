import React from 'react';

/**
 * Curated full-bleed Colectividad mural for the Community section.
 * Predominantly Bermellón (#BF282D) ground with Caliza (#F5F1E8) and Carbón (#181818)
 * architectural geometry — zero gutters, deliberate tangential continuity,
 * dominant 2x2 focal anchors and balanced rhythmic repetition.
 */
export function CommunityMural() {
  return (
    <div className="w-full overflow-hidden">
      {/* Desktop & tablet seamless mural (1200 x 400 = 6 x 2 dominant grid) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 400"
        className="hidden sm:block w-full h-auto"
        role="img"
        aria-label="Mural modular colectivo en bermellón, caliza y carbón con arcos, círculos tangenciales y cuadrados perforados."
      >
        <rect width="1200" height="400" fill="#BF282D" />

        {/* Block 1 (0..200): Paired arches forming continuous rhythm */}
        <path
          d="M0 200 V100 A100 100 0 0 1 200 100 V200 H150 V100 A50 50 0 0 0 50 100 V200Z"
          fill="#F5F1E8"
        />
        <path
          d="M0 200 V300 A100 100 0 0 0 200 300 V200 H150 V300 A50 50 0 0 1 50 300 V200Z"
          fill="#181818"
        />

        {/* Block 2 (200..600): Dominant 400x400 architectural focal plate */}
        <path
          fill="#F5F1E8"
          fillRule="evenodd"
          d="M200 0 H600 V400 H200Z M400 54 A146 146 0 1 0 400 346 A146 146 0 1 0 400 54Z"
        />
        <circle cx="400" cy="200" r="88" fill="#181818" />

        {/* Block 3 (600..800): Vertical tangential semicircle cadence */}
        <path d="M600 0 A100 100 0 0 1 600 200Z" fill="#F5F1E8" />
        <path d="M800 0 A100 100 0 0 0 800 200Z" fill="#F5F1E8" />
        <rect x="600" y="200" width="200" height="200" fill="#181818" />
        <path d="M600 200 H800 A200 200 0 0 1 600 400Z" fill="#F5F1E8" />

        {/* Block 4 (800..1000): Quarter-circle continuity linking right edge */}
        <path d="M800 0 H1000 A200 200 0 0 1 800 200Z" fill="#181818" />
        <circle cx="900" cy="300" r="100" fill="#F5F1E8" />

        {/* Block 5 (1000..1200): Double n-derived arches closing the mural */}
        <path
          fill="#F5F1E8"
          fillRule="evenodd"
          d="M1000 0 H1200 V200 H1000Z M1100 32 A68 68 0 1 0 1100 168 A68 68 0 1 0 1100 32Z"
        />
        <path
          d="M1000 400 V300 A100 100 0 0 1 1200 300 V400 H1150 V300 A50 50 0 0 0 1050 300 V400Z"
          fill="#F5F1E8"
        />
      </svg>

      {/* Mobile art-directed mural (400 x 400 cohesive square) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 400 400"
        className="block sm:hidden w-full h-auto"
        role="img"
        aria-label="Mural modular colectivo adaptado a pantalla móvil."
      >
        <rect width="400" height="400" fill="#BF282D" />
        <path
          fill="#F5F1E8"
          fillRule="evenodd"
          d="M0 0 H200 V200 H0Z M100 28 A72 72 0 1 0 100 172 A72 72 0 1 0 100 28Z"
        />
        <path d="M200 0 H400 A200 200 0 0 1 200 200Z" fill="#181818" />
        <path
          d="M0 400 V300 A100 100 0 0 1 200 300 V400 H150 V300 A50 50 0 0 0 50 300 V400Z"
          fill="#F5F1E8"
        />
        <circle cx="300" cy="300" r="100" fill="#F5F1E8" />
      </svg>
    </div>
  );
}
