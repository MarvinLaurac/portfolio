const { readFile } = require("node:fs/promises");
const { resolve, extname } = require("node:path");
const { transform } = require("esbuild");

// Une seule portée pour les modules du dialogue. Webpack suit aussi les fichiers listés.
module.exports = async function bundle(input) {
  const sources = JSON.parse(input);
  const loader = extname(sources[0]).slice(1);
  const code = await Promise.all(sources.map(name => {
    const file = resolve(this.context, name);
    this.addDependency(file);
    return readFile(file, "utf8");
  }));
  const prod = this.mode === "production";
  const result = await transform(code.join(loader === "js" ? "\n;\n" : "\n"), {
    loader,
    ...(prod && loader === "js" ? { format: "iife" } : {}),
    minifyIdentifiers: prod,
    minifySyntax: true,
    minifyWhitespace: true,
    legalComments: "none",
    charset: "utf8",
    target: "es2020",
  });
  return "export default " + JSON.stringify(result.code) + ";";
};
