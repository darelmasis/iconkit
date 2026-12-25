# Plan para publicar Iconkit en npm

## Objetivo

Preparar Iconkit para que sea una biblioteca React instalable desde npm, con
versiones reproducibles, documentación suficiente y una publicación inicial
que pueda ejecutar el propietario del paquete.

La publicación objetivo es **pública**. El repositorio GitHub puede seguir
siendo privado; esto no cambia el contenido ni los permisos del tarball que
reciben los usuarios de npm.

## Estado actual

| Área | Estado observado | Consecuencia |
| --- | --- | --- |
| npm | `npm view iconkit` devuelve `E404`; no aparece una versión publicada. El manifiesto local declara `0.1.0`. | El paquete aún no está publicado. |
| Git | `origin` apunta a `https://github.com/darelmasis/iconkit.git`, la rama es `main` y todavía no hay commits. | Aún no existe historial de versiones ni se ha subido el proyecto. |
| `.gitignore` | Actualmente excluye `assets/`, `docs/`, `scripts/` y `README.md`, además de los builds y archivos locales. | Un commit no contendría todo lo necesario para documentar y regenerar el proyecto. |
| Build y tipos | Pasaron `npm run build`, `npm run typecheck` y el build del website. Se validaron 65,508 SVG en una ejecución anterior. | La compilación funciona en el entorno actual; no prueba por sí sola todos los escenarios de consumo. |
| React | `peerDependencies` declara `react >=18`. La librería usa tipos/desarrollo con React 18; el website compila con React 19. | React 18 y 19 tienen evidencia de compilación, pero falta una matriz de pruebas automatizada. |
| Formato de módulos | El paquete tiene `"type": "module"` y exports ESM; no declara exportación CommonJS. | Consumidores que necesiten `require()` no están cubiertos. |
| Pruebas | No hay script de pruebas unitarias en `package.json`. | Faltan pruebas automatizadas de API, tipos e instalación del tarball. |

El manifiesto usa el campo `files` para incluir `dist`, `README.md`, `LICENSE` y
`CHANGELOG.md`. Por ello, los SVG fuente no se publican como archivos originales,
pero la geometría de los iconos sí está representada en los componentes
compilados de `dist`.

## Principios y decisiones


4. **Evaluar el tamaño del paquete instalado.** Los subpath exports ayudan al
   bundle final de una aplicación, pero no hacen que npm descargue solo el
   estilo importado.
5. **No guardar credenciales.** Tokens npm, `.npmrc` local y secretos de CI no
   entran en Git ni en el tarball.
6. **Publicar solo versiones verificadas.** Cada versión publicada es
   inmutable; los errores se corrigen con una versión nueva.


## Fase 2: decidir la distribución y reducir el tamaño

### Acciones

- Regenerar la librería desde la fuente autorizada y medir el resultado actual:
  ```powershell
  npm run build
  npm pack --dry-run --json
  ```
- Registrar tanto el tamaño comprimido como el desempaquetado y el número de
  archivos.
- Revisar exactamente qué publica `files` en `package.json`; comprobar que el
  tarball no incluye fuentes, datos locales, secretos ni contenido excluido.
- Acordar un presupuesto de tamaño adecuado para consumidores y CI.
- Si el paquete sigue siendo grande, evaluar opciones:
  - publicar una selección más pequeña;
  - generar paquetes npm independientes por familia/colección;
  - separar explícitamente colecciones grandes de un core pequeño.
- No asumir que `iconkit/classic` como subpath reduce la descarga inicial:
  dentro de un único paquete npm, todos los archivos publicados viajan en el
  mismo tarball.

### Criterio de salida

Hay una decisión de distribución, el contenido del tarball es intencional y su
tamaño está dentro del presupuesto elegido.

## Fase 3: hacer reproducible el repositorio Git

### Decidir dónde viven las fuentes

El website y los scripts de build usan fuentes locales. Para regenerar
`dist`, el proyecto necesita las fuentes originales o una fuente alternativa
versionada y reproducible.

- Si las fuentes están autorizadas para almacenarse en el repositorio privado y
  el costo de mantenerlas es aceptable, pueden versionarse allí aunque no se
  incluyan en npm.
- Si no deben subirse o el número de archivos perjudica el flujo de Git, definir
  otra fuente reproducible y versionada. No dejar el build dependiendo de
  archivos locales sin documentar.
- Si solo se versionan componentes procesados, adaptar y documentar el build
  para que no necesite fuentes ausentes y dejar claro que esos componentes
  procesados también contienen los diseños.
- Evaluar Git LFS solo después de comprobar el flujo completo de clonación y CI;
  no reduce el número de assets que necesitan licencia.

### Acciones Git

- Ajustar `.gitignore` para ignorar dependencias, builds, secretos y resultados
  locales, pero no ignorar accidentalmente `README.md`, `docs/` o `scripts/`.
- No eliminar las reglas que protegen `.npmrc`, `.env`, `node_modules/`,
  `dist/`, `website/dist/`, `output/` y `.playwright-cli/` sin una razón.
- Verificar qué contenido se versionará antes de `git add`; revisar que no haya
  tokens, fuentes restringidas ni resultados generados no deseados.
- Crear commits pequeños y descriptivos que establezcan el punto de partida.
- Verificar el remoto y subir `main` al repositorio privado:
  ```powershell
  git remote -v
  git status --short
  git add <archivos-revisados>
  git commit -m "chore: prepare repository for releases"
  git push -u origin main
  ```

### Criterio de salida

Un clon limpio del repositorio contiene las fuentes y herramientas definidas
como fuente de verdad, puede reconstruir el paquete y no expone secretos ni
assets no autorizados.

## Fase 4: cerrar y documentar la API de React

### Acciones

- Decidir si Iconkit será **ESM-only** o si se añadirá salida CommonJS. Si se
  mantiene ESM-only, declararlo en la documentación y probarlo en bundlers
  modernos y en el entorno Node que se quiera soportar.
- Mantener la dependencia React como `peerDependency` y validar las versiones
  mínimas soportadas; evitar depender de una versión de React instalada dentro
  de Iconkit para el consumidor.
- Crear proyectos de prueba separados para React 18 y React 19. Probar
  instalación desde el tarball, no solo la dependencia local del website.
- Verificar:
  - imports desde raíz, estilo, estilo+variante e imports legacy documentados;
  - declaraciones TypeScript para esos mismos exports;
  - `ref`, `size`, `color`, `className` y props SVG;
  - nombres accesibles y comportamiento decorativo de los iconos;
  - render en servidor si se ofrecerá SSR;
  - bundling y eliminación de exports no usados en los bundlers soportados.
- Declarar `engines` de Node solo después de definir y probar el mínimo real.
- Revisar que `exports`, `types`, `module`, `files` y los ejemplos del README
  describan la misma API.

### Criterio de salida

La matriz acordada de React, TypeScript y módulos pasa desde un proyecto limpio;
la API y las limitaciones están documentadas.

## Fase 5: pruebas automatizadas y CI

### Pruebas enfocadas

- Añadir pruebas para `IconBase`: atributos SVG, tamaño/color, accesibilidad,
  refs y manejo del título/markup.
- Añadir smoke tests para imports de raíz y de los subpaths soportados.
- Comprobar que un tarball puede instalarse y que sus tipos se resuelven.
- Probar un grupo representativo de estilos/variantes y casos con variantes
  ausentes.
- Evitar tests de volumen que solo repitan el código generado; probar contratos
  públicos y regresiones relevantes.

### CI

Actualizar el workflow CI para que una instalación limpia ejecute, según
corresponda:

1. `npm ci`
2. validación y generación de assets autorizados;
3. `npm run typecheck`;
4. pruebas automatizadas;
5. `npm run build`;
6. build del website o un smoke test de integración;
7. creación y revisión del tarball.

Mantener la publicación separada de CI: un push ordinario no debe lanzar un
release público accidentalmente.

### Criterio de salida

CI pasa en la rama principal y detecta errores de tipos, build, exports y
comportamiento público antes de publicar.

## Fase 6: metadatos y documentación del paquete

- Revisar `README.md` para incluir:
  - instalación y versiones mínimas;
  - ejemplos válidos para cada nivel de import;
  - diferencias entre ESM/CommonJS;
  - compatibilidad comprobada con React;
  - tamaños y recomendaciones de tree-shaking, sin afirmar que reducen la
    descarga del tarball;
  - accesibilidad, props, refs y variantes disponibles;
  - cómo reportar problemas.
- Completar metadatos de `package.json`: descripción, keywords, repositorio,
  homepage, bugs, `files`, exports, tipos y engines definidos.
- Actualizar `LICENSE`, `CHANGELOG.md` y cualquier aviso requerido para que no
  parezca que la licencia del código cubre automáticamente assets de terceros.
- Revisar que el website no sugiera rutas o exports que no estén incluidos en
  el tarball.

### Criterio de salida

Un usuario nuevo puede instalar el paquete, seguir un ejemplo y entender las
licencias y compatibilidades sin depender de archivos privados.

## Fase 7: validar un release candidate

Desde un clon limpio:

```powershell
npm ci
npm run icons:validate
npm run typecheck
npm run build
npm pack --dry-run
```

Después:

1. Revisar la lista de archivos y el tamaño del tarball.
2. Confirmar que no contiene secretos, fuentes excluidas ni documentación
   incompleta.
3. Crear el tarball real localmente e instalarlo en una aplicación fixture
   temporal.
4. Probar React 18 y React 19 en fixtures separados.
5. Ejecutar imports de ejemplo, typecheck y build de producción.
6. Verificar el contenido de las declaraciones `.d.ts` y las rutas `exports`.
7. Borrar el tarball/fixture temporal al terminar.

### Criterio de salida

El tarball exacto que se publicará está aprobado por contenido, licencia,
tamaño, funcionamiento y tipos.

## Fase 8: versionar y publicar la primera versión

### Preparar versión

- Mantener `0.1.0` si el API inicial aún es experimental.
- Usar `1.0.0` solo cuando el API público, las rutas de importación y las
  garantías de compatibilidad estén definidos.
- Actualizar `CHANGELOG.md`, comprobar que `package.json` y
  `package-lock.json` tienen la versión correcta y crear un commit de release.
- Crear un tag Git, por ejemplo `v0.1.0`, y subir commit y tag al remoto privado.
- Comprobar nuevamente el nombre y la versión:
  ```powershell
  npm view iconkit
  npm whoami
  ```
  No compartir ni guardar el token npm en el repositorio o en la conversación.

### Publicar manualmente

Después de que todas las fases anteriores pasen y el propietario apruebe el
contenido:

```powershell
npm publish --access public
```

El workflow existente de release puede usarse en lugar de la publicación
manual solo después de verificar sus permisos, el secreto `NPM_TOKEN` y el
proceso que lo activa. La publicación debe corresponder exactamente al tag y al
tarball validado.

### Verificar después de publicar

```powershell
npm view iconkit version
npm pack iconkit@<version>
```

Instalar esa versión desde npm en un fixture limpio, ejecutar imports y
typecheck, y crear el Release de GitHub correspondiente al tag.

### Criterio de salida

La versión aparece en npm, puede instalarse desde el registry, funciona en los
fixtures soportados y el tag/CHANGELOG coinciden con el contenido publicado.

## Fase 9: política de versiones futuras

Usar Semantic Versioning una vez estabilizado el contrato público:

- **PATCH** (`0.1.1`): correcciones compatibles.
- **MINOR** (`0.2.0`): nuevas funciones compatibles.
- **MAJOR** (`1.0.0` o superior): cambios incompatibles en nombres, props,
  exports, variantes o soporte.

Antes de `1.0.0`, comunicar que el API puede cambiar y no presentar las
versiones minor como garantía de estabilidad plena.

Flujo para cada release:

1. issue/PR con alcance definido;
2. CI verde;
3. actualización de CHANGELOG y versión;
4. revisión de `npm pack --dry-run`;
5. commit y tag;
6. publicación;
7. prueba de instalación desde npm;
8. notas de release y seguimiento de errores.

Nunca reutilizar una versión ya publicada; corregirla con un nuevo número.

## Lista final de publicación


- [ ] Tarball inspeccionado y tamaño aprobado.
- [ ] El repositorio privado permite una reconstrucción desde un clon limpio.
- [ ] `.gitignore` no excluye archivos esenciales ni permite secretos.
- [ ] Exports ESM/CommonJS, tipos y versiones React están probados/documentados.
- [ ] CI y pruebas pasan.
- [ ] README y CHANGELOG corresponden a la versión final.
- [ ] Release candidate instalado y probado desde tarball.
- [ ] Cuenta npm autenticada y con permisos sobre el nombre del paquete.
- [ ] Commit y tag coinciden con el tarball.
- [ ] El propietario aprueba y ejecuta `npm publish --access public`.
- [ ] Instalación desde el registry verificada después de publicar.

## Referencias del proyecto

- [`package.json`](./package.json)
- [`.gitignore`](./.gitignore)
- [`README.md`](./README.md)
- [`CHANGELOG.md`](./CHANGELOG.md)
- [`scripts/generate-components.ts`](./scripts/generate-components.ts)
