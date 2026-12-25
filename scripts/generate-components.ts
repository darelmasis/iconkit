import { mkdir, readdir, readFile, rm, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

interface IconSource {
  viewBox: string;
  markup: string;
}

interface StyleInfo {
  variants: Set<string>;
  icons: Map<string, IconSource>;
}

interface PackageExport {
  types: string;
  import: string;
}

/** Aliases reuse the same SVG and therefore add no client-side payload. */
const PUBLIC_ALIASES = new Map<string, string>([["House", "home"]]);

function pascalCase(value: string) {
  const result = value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return /^\d/.test(result) ? `Icon${result}` : result;
}

function componentName(name: string) {
  return `${pascalCase(name)}Icon`;
}

function staticComponentName(name: string, variant: string) {
  return `${componentName(name)}${pascalCase(variant)}`;
}

function iconGroup(name: string) {
  const initial = name.charAt(0).toLocaleLowerCase("en-US");
  return /^[a-z]$/.test(initial) ? initial : "symbols";
}

function defaultVariant(variants: Iterable<string>) {
  const available = [...variants].sort();
  return available.includes("regular")
    ? "regular"
    : available.includes("default")
      ? "default"
      : available[0];
}

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir);
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry);
    if ((await stat(full)).isDirectory()) files.push(...await walk(full));
    else if (entry.endsWith(".svg")) files.push(full);
  }
  return files;
}

function parseSvg(svg: string, filePath: string): IconSource {
  const root = svg.match(/<svg\b([^>]*)>([\s\S]*)<\/svg>/i);
  const viewBox = root?.[1].match(/\bviewBox=["']([^"']+)["']/i)?.[1];
  if (!root || !viewBox) throw new Error(`Could not parse SVG viewBox: ${filePath}`);
  const markup = root[2]
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^\s*<\?xml[^>]*\?>\s*/i, "")
    .trim();
  return { viewBox, markup };
}

function staticModuleSource(entries: Array<[string, StyleInfo]>) {
  const declarations = entries.flatMap(([name, info]) =>
    [...info.icons.entries()]
      .sort(([first], [second]) => first.localeCompare(second))
      .map(([variant, source]) => {
        const leafName = staticComponentName(name, variant);
        return `export const ${leafName} = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox=${JSON.stringify(source.viewBox)}
      html={${JSON.stringify(source.markup)}}
    />
  ),
);
`;
      }),
  );

  return `import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

${declarations.join("\n")}`;
}

function styleGroupModuleSource(
  style: string,
  group: string,
  entries: Array<[string, StyleInfo]>,
) {
  const imports = entries.flatMap(([name, info]) =>
    [...info.icons.keys()]
      .sort()
      .map((variant) => staticComponentName(name, variant)),
  );
  const declarations = entries.map(([name, info]) => {
    const component = pascalCase(name);
    const componentExport = componentName(name);
    const variants = [...info.icons.keys()].sort();
    const defaultSelection = defaultVariant(variants);
    const sources = variants
      .map((variant) => `  ${JSON.stringify(variant)}: ${staticComponentName(name, variant)},`)
      .join("\n");
    return `const ${component}Variants = {
${sources}
};

export const ${componentExport} = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ${component}Variants[variant as keyof typeof ${component}Variants]
      ?? ${component}Variants[${JSON.stringify(defaultSelection)}];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ${componentExport} instead. */
export { ${componentExport} as ${component} };
`;
  });

  return `import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ${imports.join(",\n  ")},
} from "../../../icons/static/${style}/${group}.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

${declarations.join("\n")}`;
}

function genericComponentSource(name: string, iconStyles: Map<string, StyleInfo>) {
  const component = componentName(name);
  const styles = [...iconStyles.keys()].sort();
  const defaultStyle = styles.includes("classic") ? "classic" : styles[0];
  const imports = styles.map((style) => {
    const info = iconStyles.get(style)!;
    const imported = [...info.icons.keys()]
      .sort()
      .map((variant) => {
        const leaf = staticComponentName(name, variant);
        return `${leaf} as ${leaf}${pascalCase(style)}`;
      });
    return `import { ${imported.join(", ")} } from "../static/${style}/${iconGroup(name)}.js";`;
  });
  const sources = styles.map((style) => {
    const info = iconStyles.get(style)!;
    const variants = [...info.icons.keys()]
      .sort()
      .map((variant) => `    ${JSON.stringify(variant)}: ${staticComponentName(name, variant)}${pascalCase(style)},`)
      .join("\n");
    return `  ${JSON.stringify(style)}: {\n${variants}\n  },`;
  }).join("\n");

  return `import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
${imports.join("\n")}

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
${sources}
};

export const ${component} = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "${defaultStyle}", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["${defaultStyle}"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
`;
}

async function writePackageExports(styles: string[]) {
  const packagePath = path.resolve("package.json");
  const packageJson = JSON.parse(await readFile(packagePath, "utf8")) as {
    exports?: Record<string, PackageExport>;
  } & Record<string, unknown>;
  const exports: Record<string, PackageExport> = {
    ".": {
      types: "./dist/index.d.ts",
      import: "./dist/index.js",
    },
    "./icons/*": {
      types: "./dist/icons/generated/*.d.ts",
      import: "./dist/icons/generated/*.js",
    },
  };

  for (const style of styles) {
    exports[`./${style}`] = {
      types: `./dist/styles/generated/${style}/index.d.ts`,
      import: `./dist/styles/generated/${style}/index.js`,
    };
    exports[`./${style}/*`] = {
      types: `./dist/styles/generated/${style}/*.d.ts`,
      import: `./dist/styles/generated/${style}/*.js`,
    };
  }

  packageJson.exports = exports;
  await writeFile(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);
}

async function main() {
  const root = path.resolve("assets/icons");
  const output = path.resolve("src/icons/generated");
  const staticOutput = path.resolve("src/icons/static");
  const styleOutput = path.resolve("src/styles/generated");
  const catalogOutput = path.resolve("website/src/generated/catalog.json");
  const iconGroupsOutput = path.resolve("website/src/generated/icon-groups");
  await mkdir(output, { recursive: true });
  await rm(staticOutput, { recursive: true, force: true });
  await rm(styleOutput, { recursive: true, force: true });
  await mkdir(staticOutput, { recursive: true });
  await mkdir(styleOutput, { recursive: true });
  await mkdir(path.dirname(catalogOutput), { recursive: true });
  await mkdir(iconGroupsOutput, { recursive: true });

  const styles = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && entry.name !== "glifos")
    .map((entry) => entry.name)
    .sort();
  const icons = new Map<string, Map<string, StyleInfo>>();

  for (const style of styles) {
    const styleRoot = path.join(root, style);
    for (const file of await walk(styleRoot)) {
      const relative = path.relative(styleRoot, file).split("\\").join("/");
      const [variant, fileName] = relative.split("/");
      if (!variant || !fileName) throw new Error(`Unexpected asset path: ${file}`);

      const name = fileName.replace(/\.svg$/, "");
      const data = parseSvg(await readFile(file, "utf8"), file);
      if (!icons.has(name)) icons.set(name, new Map());
      const iconStyles = icons.get(name)!;
      if (!iconStyles.has(style)) iconStyles.set(style, { variants: new Set(), icons: new Map() });
      const info = iconStyles.get(style)!;
      info.variants.add(variant);
      info.icons.set(variant, data);
    }
  }

  const sortedNames = [...icons.keys()].sort();
  const aliases = new Map<string, string>();
  const rootExports: string[] = [];
  const generatedFiles = new Set<string>();
  const canonicalNames = new Set(sortedNames.map(componentName));
  const reservedExports = new Set([
    "IconBase",
    "ICON_STYLES",
    "IconProps",
    "IconStyle",
    "IconVariant",
    "StaticIconProps",
  ]);

  for (const name of sortedNames) {
    const component = componentName(name);
    const alias = pascalCase(name);
    if (generatedFiles.has(`${component}.tsx`)) {
      throw new Error(`Icon names create a duplicate component: ${component}`);
    }
    if (
      reservedExports.has(component)
      || reservedExports.has(alias)
      || aliases.has(alias)
      || aliases.has(component)
      || (canonicalNames.has(alias) && alias !== component)
    ) {
      throw new Error(`Icon name conflicts with a public export: ${alias}`);
    }
    generatedFiles.add(`${component}.tsx`);
    aliases.set(alias, name);
    await writeFile(path.join(output, `${component}.tsx`), genericComponentSource(name, icons.get(name)!));
    const source = `./icons/generated/${component}.js`;
    rootExports.push(`export { ${component} } from "${source}";`);
    rootExports.push(`/** @deprecated Use ${component} instead. */\nexport { ${component} as ${alias} } from "${source}";`);
  }

  for (const [alias, name] of PUBLIC_ALIASES) {
    const component = componentName(name);
    const suffixedAlias = `${alias}Icon`;
    if (!icons.has(name)) throw new Error(`Public alias ${alias} targets a missing icon: ${name}`);
    if (
      reservedExports.has(alias)
      || reservedExports.has(suffixedAlias)
      || aliases.has(alias)
      || aliases.has(suffixedAlias)
      || sortedNames.map(componentName).includes(suffixedAlias)
    ) {
      throw new Error(`Public alias conflicts with an existing export: ${alias}`);
    }
    aliases.set(alias, name);
    const source = `./icons/generated/${component}.js`;
    rootExports.push(`export { ${component} as ${suffixedAlias} } from "${source}";`);
    rootExports.push(`/** @deprecated Use ${suffixedAlias} instead. */\nexport { ${component} as ${alias} } from "${source}";`);
  }

  const groupedStyleEntries = new Map<string, Map<string, Array<[string, StyleInfo]>>>();
  for (const style of styles) {
    const groups = new Map<string, Array<[string, StyleInfo]>>();
    for (const name of sortedNames) {
      const info = icons.get(name)!.get(style);
      if (!info) continue;
      const group = iconGroup(name);
      const entries = groups.get(group) ?? [];
      entries.push([name, info]);
      groups.set(group, entries);
    }
    groupedStyleEntries.set(style, groups);

    for (const [group, entries] of groups) {
      await mkdir(path.join(staticOutput, style), { recursive: true });
      await writeFile(path.join(staticOutput, style, `${group}.tsx`), staticModuleSource(entries));
      await mkdir(path.join(styleOutput, style), { recursive: true });
      await writeFile(path.join(styleOutput, style, `${group}.tsx`), styleGroupModuleSource(style, group, entries));
    }

    const groupExports = [...groups.keys()]
      .sort()
      .map((group) => `export * from "./${group}.js";`)
      .join("\n");
    const styleAliases = [...PUBLIC_ALIASES]
      .filter(([, name]) => icons.get(name)!.has(style))
      .map(([alias, name]) => {
        const source = `./${iconGroup(name)}.js`;
        const component = componentName(name);
        const suffixedAlias = `${alias}Icon`;
        return `export { ${component} as ${suffixedAlias} } from "${source}";\n/** @deprecated Use ${suffixedAlias} instead. */\nexport { ${component} as ${alias} } from "${source}";`;
      })
      .join("\n");
    await writeFile(path.join(styleOutput, style, "index.ts"), `${groupExports}\n${styleAliases}\n`);

    const variants = [...new Set(
      [...groups.values()].flatMap((entries) => entries.flatMap(([, info]) => [...info.icons.keys()])),
    )].sort();
    for (const variant of variants) {
      const variantExports = [...groups.entries()]
        .flatMap(([group, entries]) => entries
          .filter(([, info]) => info.icons.has(variant))
          .flatMap(([name]) => {
            const source = `../../../icons/static/${style}/${group}.js`;
            const icon = staticComponentName(name, variant);
            const component = componentName(name);
            const alias = pascalCase(name);
            return [
              `export { ${icon} as ${component} } from "${source}";`,
              `/** @deprecated Use ${component} instead. */\nexport { ${icon} as ${alias} } from "${source}";`,
            ];
          }),
        )
        .join("\n");
      const variantAliases = [...PUBLIC_ALIASES]
        .filter(([, name]) => icons.get(name)!.get(style)?.icons.has(variant))
        .map(([alias, name]) => {
          const source = `../../../icons/static/${style}/${iconGroup(name)}.js`;
          const icon = staticComponentName(name, variant);
          const suffixedAlias = `${alias}Icon`;
          return `export { ${icon} as ${suffixedAlias} } from "${source}";\n/** @deprecated Use ${suffixedAlias} instead. */\nexport { ${icon} as ${alias} } from "${source}";`;
        })
        .join("\n");
      await writeFile(path.join(styleOutput, style, `${variant}.ts`), `${variantExports}\n${variantAliases}\n`);
    }
  }

  const iconGroupSize = 8;
  const iconGroups: string[][] = [];
  const sortedComponentNames = sortedNames.map(componentName).sort();
  for (const [index, component] of sortedComponentNames.entries()) {
    const groupIndex = Math.floor(index / iconGroupSize);
    iconGroups[groupIndex] ??= [];
    iconGroups[groupIndex].push(component);
  }

  const groupFileNames = new Set(iconGroups.map((_, index) => `${String(index).padStart(3, "0")}.ts`));
  for (const file of await readdir(iconGroupsOutput)) {
    if (file.endsWith(".ts") && !groupFileNames.has(file)) {
      await unlink(path.join(iconGroupsOutput, file));
    }
  }
  for (const [index, group] of iconGroups.entries()) {
    const groupSource = [
      'import type { ComponentType } from "react";',
      'import type { IconProps } from "iconkit";',
      ...group.map((component) => `import { ${component} } from "iconkit/icons/${component}";`),
      "",
      "export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {",
      ...group.map((component) => `  ${JSON.stringify(component)}: ${component},`),
      "};",
      "",
    ];
    await writeFile(path.join(iconGroupsOutput, `${String(index).padStart(3, "0")}.ts`), groupSource.join("\n"));
  }
  const groupBoundaries = iconGroups.map((group) => group[group.length - 1]);
  const groupLoaders = iconGroups.map(
    (_, index) => `  () => import("./icon-groups/${String(index).padStart(3, "0")}.js"),`,
  );
  await writeFile(
    path.resolve("website/src/generated/icon-loaders.ts"),
    `import type { ComponentType } from "react";\nimport type { IconProps } from "iconkit";\n\ntype IconGroup = { ICON_GROUP: Record<string, ComponentType<IconProps>> };\ntype IconGroupLoader = () => Promise<IconGroup>;\n\nexport const ICON_GROUP_LAST_NAMES = ${JSON.stringify(groupBoundaries)};\n\nexport const ICON_GROUP_LOADERS: IconGroupLoader[] = [\n${groupLoaders.join("\n")}\n];\n`,
  );

  for (const file of await readdir(output)) {
    if (file.endsWith(".tsx") && !generatedFiles.has(file)) {
      await unlink(path.join(output, file));
    }
  }

  const catalog = Object.fromEntries(
    styles.map((style) => {
      const entries = sortedNames
        .map((name) => [name, icons.get(name)!.get(style)])
        .filter((entry): entry is [string, StyleInfo] => entry[1] !== undefined);
      return [
        style,
        {
          count: entries.reduce((total, [, info]) => total + info.icons.size, 0),
          icons: Object.fromEntries(entries.map(([name, info]) => [name, [...info.icons.keys()].sort()])),
        },
      ];
    }),
  );
  await writeFile(catalogOutput, `${JSON.stringify(catalog)}\n`);
  await writeFile(
    path.resolve("src/index.ts"),
    `export { IconBase } from "./core/IconBase.js";\nexport type { IconProps, IconStyle, IconVariant, StaticIconProps } from "./core/icon.types.js";\nexport { ICON_STYLES } from "./styles/icon-variants.js";\n${rootExports.join("\n")}\n`,
  );
  await writePackageExports(styles);

  const staticGroupCount = [...groupedStyleEntries.values()].reduce((count, groups) => count + groups.size, 0);
  console.log(`Generated ${sortedNames.length.toLocaleString()} generic icons, ${styles.length} style entrypoints, and ${staticGroupCount} tree-shakeable SVG groups.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
