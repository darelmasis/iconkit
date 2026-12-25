# Uso de iconkit en el website

El website consume los componentes publicados por `iconkit`; no contiene una segunda biblioteca de iconos ni wrappers para cada SVG.

## Arquitectura recomendada

Mantén la librería y el website como dos paquetes dentro de este mismo repositorio:

```text
iconkit/                 # paquete publicable en npm
├── assets/icons/        # SVG fuente: estilo/variante/nombre.svg
├── src/                 # IconBase, tipos y componentes generados
├── dist/                # salida publicable (generada)
└── website/             # catálogo y documentación visual
```

Esta separación es la adecuada para el proyecto actual:

- `iconkit` queda independiente y se puede publicar o instalar en otra aplicación.
- `website` demuestra y documenta el paquete sin copiar SVG ni crear componentes alternativos.
- La dependencia local `"iconkit": "file:.."` hace que el website pruebe la misma API que recibirán los consumidores.

No es necesario separar ambos en repositorios distintos. Solo tendría sentido hacerlo si el website necesitara un ciclo de despliegue, permisos o equipo totalmente independiente. Si el repositorio crece, se puede migrar a un workspace sin cambiar los imports públicos.

## Desarrollo local

Desde la raíz del repositorio:

```bash
npm install
npm run website:install
npm run website:dev
```

`website:install` compila primero la librería e instala el website. `website:dev` vuelve a compilar la librería antes de iniciar Vite.

Para crear los archivos que consume el website después de añadir o modificar SVGs:

```bash
npm run icons:validate
npm run icons:generate
npm run build
```

Los archivos de `src/icons/generated/`, `src/icons/static/`, `src/styles/generated/`, `website/src/generated/` y `dist/` son generados. No se editan a mano.

## Una instalación, tres formas de importar

Instala una única dependencia. Las rutas de estilo y variante son exports del mismo paquete: **no** se ejecuta `npm i iconkit/classic`, `npm i iconkit/sharp` ni una instalación por estilo.

```bash
npm install iconkit
```

### 1. Flexible: raíz del paquete

```tsx
import { AddIcon, HouseIcon, AirplayIcon } from "iconkit";

<AddIcon iconStyle="jelly" variant="regular" size={20} />
```

Cada nombre importado se conserva y el bundler elimina los iconos no usados. Esta forma incluye las opciones de estilo y variante del icono que importas, por lo que es conveniente cuando la interfaz necesita cambiar de familia visual en runtime.

### 2. Por estilo: fija la familia

```tsx
import { AddIcon, HouseIcon, AirplayIcon } from "iconkit/classic";

<AddIcon variant="solid" size={20} />
```

El estilo `classic` queda fijo; el componente mantiene `variant` para seleccionar una variante disponible. Solo entran los iconos nombrados de esa familia.

### 3. Recomendado: fija estilo y variante

```tsx
import { AddIcon, HouseIcon, AirplayIcon } from "iconkit/classic/regular";

<AddIcon size={20} />
```

Esta es la ruta más ligera: el import fija ambos valores y entrega únicamente los SVG exactos de los iconos que se solicitan. `AddIcon` ya no acepta `iconStyle` ni `variant`, porque esas decisiones están codificadas en la ruta. Usa las variantes que existan en el estilo, por ejemplo `thin`, `light`, `regular` o `solid`.

El catálogo genera y copia automáticamente la ruta exacta elegida, por ejemplo `iconkit/jelly/duo-regular`.

### Compatibilidad

El import anterior continúa disponible si prefieres el nombre terminado en `Icon`:

```tsx
import { AddIcon } from "iconkit/icons/AddIcon";
```

También puede importarse `AddIcon` desde la raíz. Los nombres cortos (`Add`, `Home`, `House`) siguen disponibles por compatibilidad y están obsoletos; para código nuevo usa los nombres con sufijo `Icon`.

## Props y accesibilidad

Los imports flexible y por estilo aceptan props SVG estándar además de:

| Prop | Uso |
| --- | --- |
| `iconStyle` | Solo en la raíz; estilo visual, por ejemplo `classic`, `jelly`, `whiteboard` o `sharp`. |
| `variant` | En raíz o ruta por estilo; variante disponible para ese icono. |
| `size` | Ancho y alto; acepta número o string. |
| `color` | Color CSS del icono; por defecto `currentColor`. |
| `title`, `aria-label`, `aria-hidden` | Accesibilidad. |

Cuando el icono se use sin texto, dale un nombre accesible:

```tsx
import { SearchIcon } from "iconkit/classic/regular";

export function SearchAction() {
  return <SearchIcon size={20} aria-label="Buscar" />;
}
```

Si el estilo o variante elegido en una ruta flexible no existe, la librería usa una alternativa disponible. El catálogo muestra exactamente las variantes que corresponden a cada combinación de icono y estilo.

## Regla para el website

En `website/src`, los iconos se deben importar únicamente desde `iconkit`, `iconkit/<estilo>` o `iconkit/<estilo>/<variante>` (la compatibilidad `iconkit/icons/<Nombre>Icon` también es válida).

No agregues SVGs en línea, carpetas locales de glifos, ni componentes como `WebsiteIcon` para representar iconos. El catálogo resuelve las previsualizaciones visibles en grupos pequeños (máximo ocho componentes) y mantiene paginados los resultados; la cabecera y la interfaz también cargan directamente exports de `iconkit`.

Vite deduplica `react` y `react-dom` para que, al usar `file:..`, el website y la librería compartan una única instancia de React.
