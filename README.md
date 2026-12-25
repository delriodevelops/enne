# enne

**Inteligencia en común.**

Inteligencia artificial en español, construida colectivamente.

---

## Qué es enne

enne es una iniciativa comunitaria que nace con el propósito de explorar, investigar y construir inteligencia artificial en español.

Un espacio donde reunir conocimiento, capacidad computacional y personas interesadas en participar en el desarrollo de modelos de inteligencia artificial.

El nombre hace referencia al origen de la ñ: dos letras que, mediante su unión y transformación, dieron lugar a una nueva.

Esa misma idea define el proyecto.

**La inteligencia se construye en común.**

## Estado del proyecto

> enne se encuentra en una fase inicial de formación de comunidad y exploración técnica.

Actualmente estamos reuniendo personas, compartiendo conocimientos e identificando los recursos disponibles dentro de la comunidad.

Todavía no existe un modelo entrenado, una arquitectura definitiva ni una infraestructura de entrenamiento distribuido operativa.

Las decisiones técnicas se tomarán a partir de la investigación, la experimentación y los recursos disponibles.

## Áreas de exploración

| Área | Propósito |
|---|---|
| Arquitectura | Explorar arquitecturas y estrategias de desarrollo de modelos. |
| Datos y lenguaje | Investigar corpus, calidad de datos y representación del español. |
| Computación | Evaluar el aprovechamiento de recursos computacionales heterogéneos. |
| Entrenamiento | Estudiar metodologías y viabilidad técnica. |
| Evaluación | Definir criterios de calidad, capacidades y comportamiento. |
| Gobernanza | Explorar modelos de colaboración, transparencia y licencias. |

Estas áreas representan preguntas abiertas, no decisiones técnicas cerradas ni una hoja de ruta definitiva.

## enne / compute

**Toda capacidad cuenta.**

Compute es la iniciativa de enne orientada a identificar y organizar los recursos computacionales de la comunidad.

Su objetivo inicial es conocer qué hardware existe, cuáles son sus características y qué disponibilidad podrían ofrecer sus propietarios.

Contempla diferentes familias de hardware:

- GPU dedicadas.
- Sistemas Apple Silicon.
- Estaciones de trabajo de inteligencia artificial.
- Sistemas con memoria unificada.
- Servidores y sistemas CPU.
- Otros aceleradores y configuraciones heterogéneas.

La declaración de un equipo no implica su conexión a una red de computación, la ejecución de tareas ni la cesión automática de recursos.

La futura infraestructura computacional dependerá de las conclusiones de la investigación técnica.

## enne / forma

Forma es el sistema gráfico computacional de enne.

Su propósito es construir una identidad visual viva mediante geometría, reglas de composición y generación reproducible.

Se organiza en tres motores complementarios.

### Colectividad

Composiciones modulares que representan diversidad, colaboración y construcción colectiva.

### Genoma

Exploración de identidades geométricas para futuras familias y versiones de modelos, preservando su herencia estructural.

### Continuidad

Composiciones basadas en repetición, frecuencia, curvas y relaciones entre figura y fondo.

Forma Lab permite explorar y dirigir estas composiciones.

Los motores se encuentran en desarrollo y experimentación.

## Identidad visual

La identidad de enne nace de la intersección entre el modernismo gráfico español, la abstracción escultórica, la geometría modular y el arte computacional.

No busca representar una bandera ni reproducir símbolos nacionales. Busca construir un lenguaje contemporáneo con raíces culturales propias.

### Paleta

| Color | Hexadecimal |
|---|---|
| Caliza | `#F5F1E8` |
| Carbón | `#181818` |
| Bermellón | `#BF282D` |
| Ocre | `#D4A43A` |
| Hierro | `#85847E` |

### Tipografía

Manrope.

El isotipo y el wordmark de enne utilizan geometrías propias, independientes de la tipografía.

### Mineral

Mineral es el sistema de interfaz de enne.

Una interfaz precisa, sobria, accesible y arquitectónica que permite que la identidad gráfica conserve su capacidad expresiva.

Los componentes, tokens y geometrías maestras deben mantenerse como referencias canónicas dentro del repositorio.

## Participar

**Nada se construye solo.**

No necesitas disponer de hardware especializado ni dedicarte profesionalmente a la inteligencia artificial para participar.

Puedes contribuir desde diferentes ámbitos:

- Ingeniería de software.
- Inteligencia artificial y aprendizaje automático.
- Investigación.
- Datos y lingüística.
- Evaluación.
- Infraestructura y computación.
- Diseño.
- Documentación.
- Organización comunitaria.

También puedes participar compartiendo conocimientos, planteando preguntas o ayudando a explorar nuevas posibilidades.

La comunidad se organiza actualmente en Discord.

El registro de recursos computacionales es voluntario e independiente de otras formas de participación.

---

## Desarrollo

Este repositorio contiene la plataforma web de enne, su identidad digital, los motores gráficos y las funcionalidades relacionadas con la participación y el inventario comunitario.

No contiene actualmente un modelo de lenguaje entrenado ni una infraestructura operativa de entrenamiento distribuido.

### Stack tecnológico

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- Motion.
- SVG y Canvas 2D para las exploraciones gráficas.

Las dependencias y versiones efectivas se definen en `package.json`.

### Instalación local

Clona el repositorio:

```bash
git clone https://github.com/delriodevelops/enne.git
cd enne
```

Instala las dependencias con el lockfile:

```bash
npm ci
```

Inicia el entorno de desarrollo:

```bash
npm run dev
```

Abre:

```text
http://localhost:3000
```

### Compilación

```bash
npm run build
```

La compilación descarga las fuentes de Google Fonts (`next/font/google`), por lo que requiere conexión de red.

### Producción

```bash
npm run start
```

Nota: existe un problema conocido con `next start` y la salida `standalone` (`output: 'standalone'`); consulta `docs/architecture/overview.md`. Para las pruebas visuales se sirve el bundle standalone mediante `node tests/visual/start-standalone.mjs`.

La compilación de la aplicación no garantiza que las integraciones externas, la autenticación o la persistencia estén configuradas para producción.

### Configuración

Las integraciones externas deben configurarse mediante variables de entorno.

No incluyas credenciales, secretos, tokens de acceso ni datos personales en el repositorio.

Consulta la configuración y documentación disponibles en la versión actual del código antes de habilitar servicios externos.

### Calidad

Los tokens canónicos se editan en `src/brand/tokens/tokens.json` y las geometrías maestras se documentan en `src/brand/geometry/registry.ts` y `docs/brand/geometry.md`.

Comprobaciones principales:

```bash
npm run lint
npm run typecheck
npm run tokens:check
npm run colors:check
npm run test:geometry
npm test
npm run build
```

Las pruebas visuales y de accesibilidad se ejecutan en un contenedor Playwright fijado para garantizar un entorno reproducible (requiere Docker Desktop):

```bash
npm run test:visual:docker
npm run test:a11y:docker
```

Las líneas base visuales aprobadas están versionadas en `tests/visual/snapshots/` y no se actualizan automáticamente. El flujo de aprobación, la cobertura y las limitaciones están en `docs/quality/visual-regression.md` y `docs/quality/quality-gate.md`. El flujo de integración continua (sin despliegues automáticos) está en `.github/workflows/quality-gate.yml`.

## Organización del repositorio

```text
enne/
├── app/                  # Rutas, páginas y API
├── src/
│   ├── brand/            # Identidad, tokens y geometrías
│   ├── components/       # Componentes de interfaz
│   ├── features/         # Dominios funcionales
│   │   └── compute/      # Inventario computacional
│   └── forma/            # Motores gráficos
├── public/               # Recursos públicos
├── scripts/              # Generación de tokens y auditoría de color
├── tests/                # Pruebas unitarias, visuales y de accesibilidad
├── docs/                 # Documentación técnica y de diseño
├── .github/workflows/    # Integración continua (quality gate)
├── AGENTS.md             # Reglas de implementación
├── README.md             # Introducción al proyecto
└── package.json          # Dependencias y scripts
```

La estructura evolucionará a medida que se consoliden los diferentes dominios del proyecto.

## Documentación

La documentación técnica y de diseño evoluciona junto al código. El índice está en `docs/README.md`.

| Área | Contenido |
|---|---|
| Identidad | Marca, logotipo, wordmark y dirección artística. |
| Geometría | Primitivas, proporciones y archivo cultural. |
| Mineral | Tokens, componentes, inventario de color y accesibilidad. |
| Motion | Principios de movimiento y animación. |
| Forma | Arquitectura y restricciones de los motores gráficos. |
| Compute | Inventario, hardware, memoria y futura telemetría. |
| Arquitectura | Organización técnica y decisiones de implementación. |
| Producto | Estado actual del producto. |
| Calidad | Comandos, CI, entorno visual y flujo de aprobación de líneas base. |
| Decisiones | Registros de decisiones arquitectónicas (ADR). |

Las propuestas deben distinguirse de las decisiones aprobadas y de las funcionalidades verificadas.

## Contribuir al repositorio

Antes de realizar cambios, consulta [AGENTS.md](./AGENTS.md).

Este documento establece las reglas de implementación, identidad visual, arquitectura, seguridad y calidad que deben respetar tanto los colaboradores como los agentes de programación.

Principios de contribución:

1. Comprender el contexto antes de implementar.
2. Reutilizar componentes y abstracciones existentes.
3. Respetar los tokens y geometrías canónicas.
4. Mantener la coherencia visual y técnica.
5. Documentar las decisiones relevantes.
6. Verificar los cambios antes de presentarlos.
7. Comunicar las limitaciones y el trabajo pendiente.

Las contribuciones deben resolver necesidades reales del proyecto.

Evita introducir funcionalidades especulativas, dependencias innecesarias o cambios de identidad sin consenso.

### Issues

Las incidencias y propuestas deben incluir, cuando corresponda:

- Contexto.
- Problema identificado.
- Comportamiento esperado.
- Pasos para reproducirlo.
- Capturas o referencias.
- Posible solución.

### Pull requests

Cada pull request debe tener un propósito claro y un alcance definido.

Incluye una descripción de los cambios, las decisiones relevantes, las comprobaciones realizadas y las limitaciones conocidas.

Los cambios visuales deben acompañarse de referencias que permitan evaluar su coherencia con la identidad de enne. Si un cambio requiere actualizar snapshots visuales, sigue el flujo de aprobación documentado en `docs/quality/visual-regression.md`; no regeneres líneas base para ocultar fallos.

## Privacidad y seguridad

La participación debe respetar el control de cada persona sobre sus datos y dispositivos.

El inventario computacional debe limitarse a la información necesaria para comprender los recursos disponibles.

La futura conexión de equipos, recopilación de telemetría o ejecución de tareas requerirá mecanismos independientes de autorización y consentimiento.

No se deben recopilar identificadores personales o técnicos innecesarios.

Las vulnerabilidades de seguridad no deben publicarse incluyendo credenciales, datos personales o información que facilite su explotación.

## Transparencia

enne debe distinguir siempre entre:

- Lo que existe.
- Lo que se está investigando.
- Lo que se propone.
- Lo que todavía no se ha decidido.

No se publicarán capacidades, resultados, benchmarks, métricas de entrenamiento ni estadísticas de comunidad sin información verificable que los respalde.

## Licencia

La licencia definitiva del proyecto está pendiente de definición.

Hasta que se establezca formalmente, no debe asumirse que el código, los recursos gráficos, los futuros modelos o los conjuntos de datos comparten las mismas condiciones de uso y distribución.

---

# enne

**Muchas partes. Una inteligencia.**

La inteligencia se construye en común.
