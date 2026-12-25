export type Framework = "java" | "python" | "web" | "node" | "react" | "next";
export type Language = "Javascript" | "Typescript" | "js" | "ts";
export type PackageManager = "npm" | "pnpm" | "yarn" | "bun";

interface StarterTemplateOptions {
  framework: Framework;
  language?: Language;
  packageManager?: PackageManager;
}

export function getStarterFolderName({
  framework,
  language = "Javascript",
  packageManager = "npm",
}: StarterTemplateOptions): string {

  const basicTemplates: Record<string, string> = {
    java: "java-basic",
    python: "python-basic",
    "web": "html-css-js",
    "node": "npm-node-express-js",
  };

  if (framework in basicTemplates) {
    return basicTemplates[framework];
  }

  // 2. JS/TS frameworks (nodejs, react, next)
  const langMap: Record<Language, "js" | "ts"> = {
    Javascript: "js",
    js: "js",
    Typescript: "ts",
    ts: "ts",
  };

  const langSuffix = langMap[language] ?? "js";

  return `${packageManager}-${framework}-${langSuffix}`;
}