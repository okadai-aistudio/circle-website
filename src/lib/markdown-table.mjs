export function readTable(markdown, header, path) {
  const lines = markdown.split(/\r?\n/).map((line) => line.trim());
  const heading = lines.indexOf(header);
  if (heading === -1 || !/^\|(?:\s*-{3,}\s*\|)+$/.test(lines[heading + 1] ?? "")) {
    throw new Error(path + ": テンプレートに沿った表を指定してください。");
  }

  const rows = [];
  const expectedColumns = header.split("|").length - 2;
  for (const line of lines.slice(heading + 2)) {
    if (!line.startsWith("|")) break;
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    if (!line.endsWith("|") || cells.length !== expectedColumns || cells.some((cell) => !cell)) {
      throw new Error(path + ": 表に空欄があるか、列の数が違います。 " + line);
    }
    rows.push(cells);
  }
  return rows;
}
