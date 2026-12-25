# iconkit

Iconkit is an ESM-only React SVG library with 17 visual styles and thousands of generated icon components.

## Compatibility

- React 18 or newer (React 18 and React 19 are supported).
- TypeScript projects with package exports support.
- Node.js 18 or newer for build and development tooling.
- Modern bundlers and ESM-only applications. CommonJS `require()` is not supported.

## Install

```bash
npm install iconkit
```

React 18 or newer is required as a peer dependency.

## Import an icon

Choose the import level that matches the control you need. All forms come from a single installation:

```bash
npm install iconkit
```

### Exact style and variant (recommended)

```tsx
import { AddIcon, HouseIcon, AirplayIcon } from "iconkit/classic/regular";

export function Example() {
  return <AddIcon size={24} aria-label="Add" />;
}
```

`iconkit/classic/regular` fixes both decisions and only ships the exact SVGs named in the import. It is the lightest option and accepts regular SVG props such as `size`, `color`, `className`, refs and ARIA attributes.

### Fixed style

```tsx
import { AddIcon, HouseIcon, AirplayIcon } from "iconkit/classic";

<AddIcon variant="solid" size={24} />
```

The family is fixed, while `variant` remains available. Only the named icons from that family are imported.

### Flexible root import

```tsx
import { AddIcon, HouseIcon, AirplayIcon } from "iconkit";

<AddIcon iconStyle="jelly" variant="duo-regular" size={24} />
```

Use the root when style must change at runtime. Modern bundlers remove icon exports you do not import; the selected icon keeps its available styles and variants.

There is no `npm install iconkit/classic` or package per family: `classic`, `sharp`, `jelly` and every other route are exports of `iconkit` itself. Short names (`Add`, `Home`, `House`) remain available as deprecated aliases; prefer the explicit `*Icon` exports. The legacy `import { AddIcon } from "iconkit/icons/AddIcon"` path remains available for compatibility.

Variant availability depends on the selected icon and style. In flexible imports, an unavailable variant falls back to `regular`, then `default`, then the first available variant. If the selected icon does not exist in a style, it uses that icon's default style.

## Props and accessibility

Icon components accept `size`, `color`, `className`, `ref`, and ordinary SVG props. Set `title`, `aria-label`, or `aria-labelledby` for an accessible icon. Icons without an accessible name are decorative by default (`aria-hidden="true"`).

## Package size and licensing

The 0.1.0 release target is kept under 25 MB compressed and 150 MB unpacked. Subpath exports improve application bundling and tree-shaking; they do not reduce the number of files downloaded in the npm tarball.

The MIT license covers Iconkit code. SVG artwork may have separate provenance and distribution requirements. Review [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and the rights for any icons you distribute before publishing derivative products.

## Browse the library

```bash
npm install
npm run website:install
npm run website:dev
```

Open the local Vite URL to search icons, browse styles, select variants, preview colors and sizes, and copy a ready-to-use React snippet. The website depends on the local `iconkit` package, whose package exports resolve to the compiled files in `dist`. It loads components directly from `iconkit` subpath exports; no website-specific icon or glyph components are used. Visible catalog previews load on demand in groups of at most eight, while the catalog endpoint contains metadata only.
The website UI is built with Quickit UI 1.9 and Tailwind CSS 4.

Website code is organized by responsibility: `website/src/App.tsx` composes the page, `components/` contains the UI sections, `hooks/` owns theme/catalog/preview behavior, and `lib/` and `types/` hold shared helpers and types.

See [the website integration guide](docs/USO.md) for the recommended package layout, local workflow, direct imports, and accessibility rules.

## Build and contribute

```bash
npm run icons:validate
npm run icons:generate
npm run typecheck
npm run build
```

Place source SVGs in `assets/icons/<style>/<variant>/<name>.svg`. Generated components and catalog metadata are derived from these files; do not edit generated files by hand. The `glifos` directory is intentionally excluded.
