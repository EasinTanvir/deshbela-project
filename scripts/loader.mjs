import { pathToFileURL } from "node:url";
import { existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve("src");

export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) {
    let file = path.join(root, specifier.slice(2));
    if (!path.extname(file) || !/\.(js|jsx|jpg|png|css)$/.test(file)) {
      if (existsSync(file + ".js")) file += ".js";
    }
    return next(pathToFileURL(file).href, context);
  }
  try {
    return await next(specifier, context);
  } catch (error) {
    if (specifier.startsWith(".") && !path.extname(specifier)) return next(specifier + ".js", context);
    throw error;
  }
}

export async function load(url, context, next) {
  if (/\.(jpg|jpeg|png)$/.test(url)) {
    const base = path.basename(new URL(url).pathname).replace(/\.\w+$/, "");
    const name = "asset:" + base.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
    return { format: "module", shortCircuit: true, source: `export default ${JSON.stringify(name)};` };
  }
  return next(url, context);
}
