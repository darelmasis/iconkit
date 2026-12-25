import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

type Catalog = Record<string, { icons: Record<string, string[]> }>;

const PUBLIC_ALIASES = new Map<string, string>([["House", "home"]]);

function pascalCase(value: string) {
  const result = value.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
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

async function write(relativePath: string, contents: string) {
  const target = path.resolve("dist", relativePath);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents);
}

const componentType = "ForwardRefExoticComponent";

async function main() {
  const catalog = JSON.parse(await readFile(path.resolve("website/src/generated/catalog.json"), "utf8")) as Catalog;
  const styles = Object.keys(catalog).sort();
  const names = [...new Set(styles.flatMap((style) => Object.keys(catalog[style].icons)))].sort();

  await write("core/icon.types.d.ts", `import type { SVGProps } from "react";

export type IconStyle = ${styles.map((style) => JSON.stringify(style)).join(" | ")};
export type IconVariant = "default" | "regular" | "light" | "solid" | "thin" | "duo-regular" | "fill-regular" | "duo-solid" | "press-duo-regular" | "press-regular" | "duo-semibold" | "fill-semibold" | "semibold";

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
  iconStyle?: IconStyle;
  variant?: IconVariant;
  title?: string;
}

export type StaticIconProps = Omit<IconProps, "iconStyle" | "variant">;
`);
  await write("core/IconBase.d.ts", `import type { ${componentType}, ReactNode } from "react";
import type { IconProps } from "./icon.types.js";

export interface IconBaseProps extends IconProps {
  viewBox: string;
  children?: ReactNode;
  html?: string;
}

export declare const IconBase: ${componentType}<IconBaseProps>;
`);
  await write("styles/icon-variants.d.ts", `import type { IconStyle } from "../core/icon.types.js";

export declare const ICON_STYLES: readonly IconStyle[];
`);

  for (const name of names) {
    const component = componentName(name);
    await write(`icons/generated/${component}.d.ts`, `import type { ${componentType} } from "react";
import type { IconProps } from "../../core/icon.types.js";

export declare const ${component}: ${componentType}<IconProps>;
`);
  }

  for (const style of styles) {
    const icons = catalog[style].icons;
    const groups = new Map<string, string[]>();
    for (const name of Object.keys(icons).sort()) {
      const group = iconGroup(name);
      const entries = groups.get(group) ?? [];
      entries.push(name);
      groups.set(group, entries);
    }

    for (const [group, groupNames] of groups) {
      const staticDeclarations = groupNames.flatMap((name) => icons[name]
        .sort()
        .map((variant) => `export declare const ${staticComponentName(name, variant)}: ${componentType}<StaticIconProps>;`))
        .join("\n");
      await write(`icons/static/${style}/${group}.d.ts`, `import type { ${componentType} } from "react";
import type { StaticIconProps } from "../../../core/icon.types.js";

${staticDeclarations}
`);

      const styleDeclarations = groupNames
        .flatMap((name) => {
          const component = componentName(name);
          const alias = pascalCase(name);
          return [
            `export declare const ${component}: ${componentType}<StyleIconProps>;`,
            `/** @deprecated Use ${component} instead. */\nexport { ${component} as ${alias} };`,
          ];
        })
        .join("\n");
      await write(`styles/generated/${style}/${group}.d.ts`, `import type { ${componentType} } from "react";
import type { IconProps } from "../../../core/icon.types.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

${styleDeclarations}
`);
    }

    const sortedGroups = [...groups.keys()].sort();
    const styleAliases = [...PUBLIC_ALIASES]
      .filter(([, name]) => icons[name] !== undefined)
      .map(([alias, name]) => {
        const source = `./${iconGroup(name)}.js`;
        const component = componentName(name);
        const suffixedAlias = `${alias}Icon`;
        return `export { ${component} as ${suffixedAlias} } from "${source}";\n/** @deprecated Use ${suffixedAlias} instead. */\nexport { ${component} as ${alias} } from "${source}";`;
      });
    await write(`styles/generated/${style}/index.d.ts`, `${[...sortedGroups.map((group) => `export * from "./${group}.js";`), ...styleAliases].join("\n")}
`);

    const variants = [...new Set(Object.values(icons).flat())].sort();
    for (const variant of variants) {
      const exports = [...groups.entries()].flatMap(([group, groupNames]) => groupNames
        .filter((name) => icons[name].includes(variant))
        .flatMap((name) => {
          const source = `../../../icons/static/${style}/${group}.js`;
          const icon = staticComponentName(name, variant);
          const component = componentName(name);
          const alias = pascalCase(name);
          return [
            `export { ${icon} as ${component} } from "${source}";`,
            `/** @deprecated Use ${component} instead. */\nexport { ${icon} as ${alias} } from "${source}";`,
          ];
        }));
      const variantAliases = [...PUBLIC_ALIASES]
        .filter(([, name]) => icons[name]?.includes(variant))
        .map(([alias, name]) => {
          const source = `../../../icons/static/${style}/${iconGroup(name)}.js`;
          const icon = staticComponentName(name, variant);
          const suffixedAlias = `${alias}Icon`;
          return `export { ${icon} as ${suffixedAlias} } from "${source}";\n/** @deprecated Use ${suffixedAlias} instead. */\nexport { ${icon} as ${alias} } from "${source}";`;
        });
      await write(`styles/generated/${style}/${variant}.d.ts`, `${[...exports, ...variantAliases].join("\n")}
`);
    }
  }

  const rootExports = names.flatMap((name) => {
    const component = componentName(name);
    const source = `./icons/generated/${component}.js`;
    const alias = pascalCase(name);
    return [
      `export { ${component} } from "${source}";`,
      `/** @deprecated Use ${component} instead. */\nexport { ${component} as ${alias} } from "${source}";`,
    ];
  });
  for (const [alias, name] of PUBLIC_ALIASES) {
    if (!names.includes(name)) throw new Error(`Public alias ${alias} targets a missing icon: ${name}`);
    const component = componentName(name);
    const source = `./icons/generated/${component}.js`;
    const suffixedAlias = `${alias}Icon`;
    rootExports.push(`export { ${component} as ${suffixedAlias} } from "${source}";`);
    rootExports.push(`/** @deprecated Use ${suffixedAlias} instead. */\nexport { ${component} as ${alias} } from "${source}";`);
  }
  await write("index.d.ts", `export { IconBase } from "./core/IconBase.js";
export type { IconProps, IconStyle, IconVariant, StaticIconProps } from "./core/icon.types.js";
export { ICON_STYLES } from "./styles/icon-variants.js";
${rootExports.join("\n")}
`);

  console.log(`Generated declarations for ${names.length.toLocaleString()} icons and ${styles.length} styles.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
