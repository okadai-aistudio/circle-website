const activityStatuses = ["企画中", "活動中", "休止中", "完了"];
const recruitmentStatuses = ["募集中", "募集なし", "募集停止"];

function readFields(markdown, path) {
  const fields = new Map();
  for (const line of markdown.split(/\r?\n/)) {
    const field = line.match(/^- ([^：]+)：(.*)$/);
    if (!field) continue;
    const [, label, value] = field;
    if (fields.has(label)) throw new Error(path + ": 「" + label + "」が重複しています。");
    fields.set(label, value.trim());
  }

  return (label, required = true) => {
    const value = fields.get(label);
    if (required && !value) throw new Error(path + ": 「" + label + "」を入力してください。");
    return value;
  };
}

function readTable(markdown, header, path) {
  const lines = markdown.split(/\r?\n/).map((line) => line.trim());
  const heading = lines.indexOf(header);
  if (heading === -1 || !/^\|(?:\s*-{3,}\s*\|)+$/.test(lines[heading + 1] ?? "")) {
    throw new Error(path + ": テンプレートに沿った表を指定してください。");
  }

  const rows = [];
  for (const line of lines.slice(heading + 2)) {
    if (!line.startsWith("|")) break;
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    const expectedColumns = header.split("|").length - 2;
    if (!line.endsWith("|") || cells.length !== expectedColumns || cells.some((cell) => !cell)) {
      throw new Error(path + ": 表に空欄があるか、列の数が違います。 " + line);
    }
    rows.push(cells);
  }
  return rows;
}

function readIndex(markdown) {
  const path = "projects/README.md";
  const header = "| プロジェクト | 活動状態 | 募集状態 | 募集分野 | 最終更新日 |";
  const seen = new Set();
  return readTable(markdown, header, path).map(([link, activityStatus, recruitmentStatus, fields, updated]) => {
    const entry = link.match(/^\[([^\]]+)\]\(([a-z0-9]+(?:-[a-z0-9]+)*)\/README\.md\)$/);
    if (!entry || entry[2] === "new") throw new Error(path + ": 一覧のリンクまたはIDを確認してください。 " + link);
    const [, name, slug] = entry;
    if (seen.has(slug)) throw new Error(path + ": IDが重複しています。 " + slug);
    seen.add(slug);
    return { slug, name, activityStatus, recruitmentStatus, fields, updated };
  });
}

async function readRecruitment(readMarkdown, path, status) {
  const markdown = await readMarkdown(path);
  const field = readFields(markdown, path);
  const legacyStatus = field("募集状態", false);
  if (legacyStatus && legacyStatus !== status) {
    throw new Error(path + ": 募集状態がプロジェクト概要と一致しません。");
  }

  const roleNames = new Set();
  const roles = readTable(markdown, "| 役割 | 活動内容 |", path).map(([name, description]) => {
    if (roleNames.has(name)) throw new Error(path + ": 役割が重複しています。 " + name);
    roleNames.add(name);
    return { name, description };
  });

  if (status === "募集中" && roles.length === 0) {
    throw new Error(path + ": 募集時は役割を1つ以上入力してください。");
  }

  return {
    roles,
    experience: field("必要な経験"),
    location: field("活動場所"),
    frequency: field("活動頻度"),
    legacyUpdated: field("最終更新日", false),
  };
}

async function readProject(readMarkdown, entry) {
  const { slug, name, activityStatus, recruitmentStatus, fields, updated } = entry;
  const directory = "projects/" + slug;
  const path = directory + "/README.md";
  const markdown = await readMarkdown(path);
  const [title, ...lines] = markdown.split(/\r?\n/);
  const introductionStart = lines.indexOf("## 紹介");
  const fieldsEnd = introductionStart === -1 ? undefined : introductionStart;
  const field = readFields(lines.slice(0, fieldsEnd).join("\n"), path);
  const id = field("ID").replace(/^`([a-z0-9-]+)`$/, "$1");

  for (const [label, expected, actual] of [
    ["ID", slug, id],
    ["プロジェクト名", name, title.replace(/^# /, "").trim()],
    ["活動状態", activityStatus, field("活動状態")],
    ["募集状態", recruitmentStatus, field("募集状態")],
    ["最終更新日", updated, field("最終更新日")],
  ]) {
    if (expected !== actual) throw new Error(path + ": 「" + label + "」が一覧と一致しません。");
  }

  const date = new Date(updated + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(updated) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== updated) {
    throw new Error(path + ": 最終更新日は YYYY-MM-DD の実在する日付を入力してください。");
  }
  if (!activityStatuses.includes(activityStatus) || !recruitmentStatuses.includes(recruitmentStatus)) {
    throw new Error(path + ": テンプレートの活動状態・募集状態を指定してください。");
  }

  const recruitmentLink = field("募集情報", false);
  if (recruitmentLink && !/^\[[^\]]+\]\(recruitment\.md\)$/.test(recruitmentLink)) {
    throw new Error(path + ": 「募集情報」は同じフォルダの recruitment.md にリンクしてください。");
  }
  if (!recruitmentLink && recruitmentStatus === "募集中") {
    throw new Error(path + ": 募集中の場合は募集情報へのリンクを指定してください。");
  }
  const recruitmentPath = directory + "/recruitment.md";
  const recruitment = recruitmentLink ? await readRecruitment(readMarkdown, recruitmentPath, recruitmentStatus) : undefined;
  const roles = recruitment?.roles ?? [];
  if ((roles.map(({ name }) => name).join("、") || "—") !== fields) {
    throw new Error(recruitmentPath + ": 「募集分野」が一覧の役割名・順番と一致しません。");
  }
  if (recruitment?.legacyUpdated && recruitment.legacyUpdated !== updated) {
    throw new Error(recruitmentPath + ": 最終更新日がプロジェクト概要と一致しません。");
  }

  const introduction = introductionStart === -1 ? "" : lines.slice(introductionStart + 1).join("\n").trim();
  return {
    slug,
    name,
    description: field("概要"),
    introduction: introduction ? introduction.split(/\n\s*\n/).map((paragraph) => paragraph.trim()) : [],
    purpose: field("目的・目指す成果"),
    activity: field("活動内容"),
    activityStatus,
    recruitmentStatus,
    roles,
    recruitment: recruitment && {
      experience: recruitment.experience,
      location: recruitment.location,
      frequency: recruitment.frequency,
    },
    updated,
    githubUrl: "https://github.com/okadai-aistudio/projects/tree/main/" + directory,
  };
}

export async function loadRegistryProjects(readMarkdown) {
  const entries = readIndex(await readMarkdown("projects/README.md"));
  return Promise.all(entries.map((entry) => readProject(readMarkdown, entry)));
}
