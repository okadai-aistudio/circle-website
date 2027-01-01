import { readTable } from "./markdown-table.mjs";

const cPath = "learning/curriculum/c/README.md";
const cppPath = "learning/curriculum/cpp/README.md";

function readExamples(markdown, chapterIds) {
  const examples = new Map();
  const section = markdown.split(/(?=^## )/m).find((block) => block.startsWith("## 関連する公開成果物"));
  for (const line of section?.split(/\r?\n/) ?? []) {
    if (!line.startsWith("- ")) continue;
    const match = line.match(/^- \[(C\d{2})[：:][^\]]+\]\(\.\.\/\.\.\/c\/([a-zA-Z0-9_-]+)\/(c\d{2})\/README\.md\)$/);
    if (!match || !chapterIds.includes(match[1]) || match[1].toLowerCase() !== match[3]) {
      throw new Error(cPath + ": 公開成果物の章番号と公開先を確認してください。");
    }
    const [, id, handle, chapter] = match;
    const path = "c/" + handle + "/" + chapter + "/README.md";
    examples.set(id, [...(examples.get(id) ?? []), path]);
  }
  return examples;
}

function validateChapters(rows, prefix, path) {
  const seen = new Set();
  const pattern = new RegExp("^" + prefix + "\\d{2}$");
  if (!rows.length) throw new Error(path + ": 公開ロードマップの章がありません。");
  for (const [id] of rows) {
    if (!pattern.test(id) || seen.has(id)) throw new Error(path + ": 章番号を確認してください。 " + id);
    seen.add(id);
  }
}

export async function loadLearningCurriculum(readMarkdown) {
  const [cMarkdown, cppMarkdown] = await Promise.all([readMarkdown(cPath), readMarkdown(cppPath)]);
  const cRows = readTable(cMarkdown, "| 章 | 学ぶこと | 実践・目標 |", cPath);
  const cppRows = readTable(cppMarkdown, "| 章 | 学ぶこと・到達目標 |", cppPath);
  validateChapters(cRows, "C", cPath);
  validateChapters(cppRows, "CPP", cppPath);
  const examples = readExamples(cMarkdown, cRows.map(([id]) => id));

  return {
    c: cRows.map(([id, topics, goal]) => ({ id, topics, goal, examples: examples.get(id) ?? [] })),
    cpp: cppRows.map(([id, topics]) => ({ id, topics })),
  };
}
