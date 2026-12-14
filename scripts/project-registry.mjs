import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { loadRegistryProjects } from "../src/lib/project-registry.mjs";

const revisionFile = "project-registry.ref";
const manifest = "src/data/.projects.generated.json";

async function prepareProjects() {
  const revision = (await readFile(revisionFile, "utf8")).trim();
  if (!/^[0-9a-f]{40}$/.test(revision)) {
    throw new Error(revisionFile + ": projects リポジトリのコミットSHA（40桁）を指定してください。");
  }

  const source = "https://raw.githubusercontent.com/okadai-aistudio/projects/" + revision + "/";
  const projects = await loadRegistryProjects(async (path) => {
    try {
      const response = await fetch(source + path, { signal: AbortSignal.timeout(15_000) });
      if (!response.ok) throw new Error("HTTP " + response.status);
      return await response.text();
    } catch (error) {
      throw new Error(path + ": 登録情報を取得できません（" + revision + "）。 " + error.message, { cause: error });
    }
  });

  await writeFile(manifest, JSON.stringify(projects, null, 2) + "\n");
  console.log("プロジェクトの登録情報を読み込みました（" + projects.length + "件）。");
}

async function checkProjectExport() {
  const projects = JSON.parse(await readFile(manifest, "utf8"));
  for (const { slug } of projects) {
    const file = join("out", "projects", slug, "index.html");
    if (!(await readFile(file)).length) throw new Error(file + ": 詳細ページが空です。");
  }
  console.log("プロジェクト詳細の静的出力を確認しました（" + projects.length + "件）。");
}

try {
  switch (process.argv[2]) {
    case "prepare":
      await prepareProjects();
      break;
    case "check":
      await checkProjectExport();
      break;
    default:
      throw new Error("引数に prepare または check を指定してください。");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
