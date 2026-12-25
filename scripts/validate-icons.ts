import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("assets/icons");
const ignoredStyles = new Set(["glifos"]);
const expectedStyles = [
  "brands",
  "chisel",
  "classic",
  "duotone",
  "etch",
  "graphite",
  "jelly",
  "mosaic",
  "notdog",
  "pixel",
  "sharp",
  "sharp-duotone",
  "slab",
  "thumbprint",
  "utility",
  "vellum",
  "whiteboard",
];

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

function validSegment(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

async function main() {
  const styles = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && !ignoredStyles.has(entry.name))
    .map((entry) => entry.name);
  if (styles.length !== expectedStyles.length || expectedStyles.some((style) => !styles.includes(style))) {
    throw new Error(`Expected icon styles: ${expectedStyles.join(", ")}`);
  }

  let count = 0;
  const seen = new Set<string>();
  for (const style of styles) {
    if (!validSegment(style)) throw new Error(`Invalid style name: ${style}`);
    for (const file of await walk(path.join(root, style))) {
      const relative = path.relative(root, file).split("\\").join("/");
      const segments = relative.split("/");
      if (segments.length !== 3) {
        throw new Error(`Expected style/variant/name.svg path: ${relative}`);
      }

      const [styleName, variant, fileName] = segments;
      const iconName = fileName.replace(/\.svg$/, "");
      if (!validSegment(variant) || !validSegment(iconName)) {
        throw new Error(`Invalid variant or icon name: ${relative}`);
      }

      const key = `${styleName}/${variant}/${iconName}`;
      if (seen.has(key)) throw new Error(`Duplicate icon variant: ${key}`);
      seen.add(key);

      const svg = await readFile(file, "utf8");
      if (!/<svg\b[^>]*viewBox=["'][^"']+["']/i.test(svg)) {
        throw new Error(`Missing SVG root or viewBox: ${relative}`);
      }
      const unsafeContent = /<script\b|<foreignObject\b|<!DOCTYPE|<!ENTITY|\bon[a-z][a-z0-9_-]*\s*=|(?:href|src)\s*=|@import|url\(\s*['"]?(?:https?:|data:|javascript:)/i.test(svg);
      if (unsafeContent) {
        throw new Error(`Unsafe or external SVG content: ${relative}`);
      }
      count += 1;
    }
  }

  console.log(`Validated ${count.toLocaleString()} SVGs across ${styles.length} styles.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
