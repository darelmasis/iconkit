import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { optimize } from "svgo";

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

async function main() {
  const root = path.resolve("assets/icons");
  const files = await walk(root);
  for (const file of files) {
    const source = await readFile(file, "utf8");
    const result = optimize(source, {
      plugins: [
        "preset-default",
        "removeDimensions",
        {
          name: "convertColors",
          params: { currentColor: true },
        },
      ],
    });
    await writeFile(file, result.data);
  }
  console.log(`Optimized ${files.length} SVG icon(s).`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
