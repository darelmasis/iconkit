# Contributing

1. Add SVGs to `assets/icons/<style>/<variant>/<name>.svg`.
2. Use lowercase kebab-case names and a valid SVG `viewBox`.
3. Keep SVGs self-contained: scripts and external references are not allowed.
4. Run `npm run icons:validate`, `npm run icons:generate`, and `npm run build`.

The `glifos` directory is excluded. Do not edit generated React components or catalog metadata by hand.
