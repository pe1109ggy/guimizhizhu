import fs from "node:fs";
import path from "node:path";
import { TextDecoder } from "node:util";

const workspaceDir = "/Users/eucine/Documents/Codex/2026-05-09-22-prd";
const sourcePath =
  "/Users/eucine/Downloads/《诡秘之主》（精校版全本）作者：爱潜水的乌贼.txt";
const outputDir = path.join(workspaceDir, "data");
const normalizedDir = path.join(outputDir, "normalized");
const chaptersDir = path.join(outputDir, "chapters");
const scaffoldsDir = path.join(outputDir, "scaffolds");

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function padChapter(number) {
  return String(number).padStart(4, "0");
}

function cleanLine(line) {
  return line.replace(/\r/g, "").trimEnd();
}

function summarizeChapter(text) {
  const paragraph = text
    .split("\n")
    .map((line) => line.trim())
    .find((line) => line && !/^第[一二三四五六七八九十百千万两0-9]+章/.test(line));

  if (!paragraph) return "";
  return paragraph.slice(0, 80);
}

function extractPartTitle(line) {
  const match = line.match(/^第([零〇一二三四五六七八九十百千万两0-9]+)部\s+(.+)$/);
  if (!match) return null;
  return {
    raw: line,
    orderLabel: match[1],
    title: match[2].trim(),
  };
}

function extractChapterTitle(line) {
  const match = line.match(/^第([零〇一二三四五六七八九十百千万两0-9]+)章\s+(.+)$/);
  if (!match) return null;
  return {
    raw: line,
    orderLabel: match[1],
    title: match[2].trim(),
  };
}

function main() {
  ensureDir(outputDir);
  ensureDir(normalizedDir);
  ensureDir(chaptersDir);
  ensureDir(scaffoldsDir);

  const rawBuffer = fs.readFileSync(sourcePath);
  const decoder = new TextDecoder("gb18030");
  const normalizedText = decoder.decode(rawBuffer).replace(/\r\n/g, "\n");
  const normalizedPath = path.join(normalizedDir, "lord-of-the-mysteries.utf8.txt");
  fs.writeFileSync(normalizedPath, normalizedText, "utf8");

  const lines = normalizedText.split("\n").map(cleanLine);

  const partRecords = [];
  const chapterRecords = [];
  let currentPart = null;
  let currentChapter = null;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const lineNo = index + 1;

    const part = extractPartTitle(line);
    if (part) {
      currentPart = {
        id: `part-${String(partRecords.length + 1).padStart(2, "0")}`,
        order: partRecords.length + 1,
        orderLabel: part.orderLabel,
        title: part.title,
        lineStart: lineNo,
      };
      partRecords.push(currentPart);
      if (chapterRecords.length) {
        const previousPart = partRecords[partRecords.length - 2];
        if (previousPart && !previousPart.lineEnd) {
          previousPart.lineEnd = lineNo - 1;
        }
      }
      continue;
    }

    const chapter = extractChapterTitle(line);
    if (chapter) {
      if (currentChapter) {
        currentChapter.lineEnd = lineNo - 1;
        const chapterLines = lines.slice(currentChapter.lineStart, currentChapter.lineEnd);
        const chapterText = chapterLines.join("\n").trim();
        currentChapter.paragraphCount = chapterLines.filter((item) => item.trim()).length;
        currentChapter.preview = summarizeChapter(chapterText);
        currentChapter.file = `chapter-${padChapter(currentChapter.number)}.json`;
        fs.writeFileSync(
          path.join(chaptersDir, currentChapter.file),
          JSON.stringify(
            {
              id: currentChapter.id,
              number: currentChapter.number,
              chapterLabel: currentChapter.chapterLabel,
              title: currentChapter.title,
              part: currentChapter.part,
              lineStart: currentChapter.lineStart,
              lineEnd: currentChapter.lineEnd,
              preview: currentChapter.preview,
              text: chapterText,
            },
            null,
            2,
          ),
          "utf8",
        );
      }

      currentChapter = {
        id: `chapter-${padChapter(chapterRecords.length + 1)}`,
        number: chapterRecords.length + 1,
        chapterLabel: chapter.orderLabel,
        title: chapter.title,
        part: currentPart
          ? {
              id: currentPart.id,
              order: currentPart.order,
              title: currentPart.title,
            }
          : null,
        lineStart: lineNo + 1,
      };
      chapterRecords.push(currentChapter);
    }
  }

  if (currentChapter) {
    currentChapter.lineEnd = lines.length;
    const chapterLines = lines.slice(currentChapter.lineStart, currentChapter.lineEnd);
    const chapterText = chapterLines.join("\n").trim();
    currentChapter.paragraphCount = chapterLines.filter((item) => item.trim()).length;
    currentChapter.preview = summarizeChapter(chapterText);
    currentChapter.file = `chapter-${padChapter(currentChapter.number)}.json`;
    fs.writeFileSync(
      path.join(chaptersDir, currentChapter.file),
      JSON.stringify(
        {
          id: currentChapter.id,
          number: currentChapter.number,
          chapterLabel: currentChapter.chapterLabel,
          title: currentChapter.title,
          part: currentChapter.part,
          lineStart: currentChapter.lineStart,
          lineEnd: currentChapter.lineEnd,
          preview: currentChapter.preview,
          text: chapterText,
        },
        null,
        2,
      ),
      "utf8",
    );
  }

  const lastPart = partRecords.at(-1);
  if (lastPart && !lastPart.lineEnd) {
    lastPart.lineEnd = lines.length;
  }

  const meta = {
    title: "诡秘之主",
    author: "爱潜水的乌贼",
    sourcePath,
    normalizedPath,
    encoding: "gb18030 -> utf8",
    totalLines: lines.length,
    totalParts: partRecords.length,
    totalChapters: chapterRecords.length,
    generatedAt: new Date().toISOString(),
  };

  fs.writeFileSync(path.join(outputDir, "meta.json"), JSON.stringify(meta, null, 2), "utf8");
  fs.writeFileSync(
    path.join(chaptersDir, "index.json"),
    JSON.stringify(
      {
        meta,
        parts: partRecords,
        chapters: chapterRecords.map((chapter) => ({
          id: chapter.id,
          number: chapter.number,
          chapterLabel: chapter.chapterLabel,
          title: chapter.title,
          part: chapter.part,
          lineStart: chapter.lineStart,
          lineEnd: chapter.lineEnd,
          paragraphCount: chapter.paragraphCount,
          preview: chapter.preview,
          file: chapter.file,
        })),
      },
      null,
      2,
    ),
    "utf8",
  );

  fs.writeFileSync(
    path.join(scaffoldsDir, "characters.json"),
    JSON.stringify(
      {
        description: "角色结构骨架。后续按章节补充状态快照，避免静态百科式剧透。",
        fields: {
          id: "角色唯一 ID",
          name: "当前最常用公开名",
          aliases: ["别名/代号"],
          firstAppearanceChapter: "首次登场章节号",
          tags: ["主角", "塔罗会", "值夜者"],
          snapshots: [
            {
              startChapter: 1,
              endChapter: 20,
              publicSummary: "截至该章节段可以公开展示的安全摘要",
              status: "alive | missing | dead | unknown",
              organizationIds: ["organization-id"],
              pathwayId: "pathway-id or unknown",
              sequence: "number or unknown",
              keyMemories: ["一条到两条短回忆点"],
            },
          ],
        },
        items: [],
      },
      null,
      2,
    ),
    "utf8",
  );

  fs.writeFileSync(
    path.join(scaffoldsDir, "pathways.json"),
    JSON.stringify(
      {
        description: "22 条途径结构骨架。重点记录每个序列和途径信息的首次公开章节。",
        fields: {
          id: "途径唯一 ID",
          name: "途径名称",
          revealChapter: "该途径首次明确公开的章节",
          sequences: [
            {
              number: 9,
              name: "序列名",
              revealChapter: 1,
            },
          ],
          representatives: ["character-id"],
        },
        items: [],
      },
      null,
      2,
    ),
    "utf8",
  );

  fs.writeFileSync(
    path.join(scaffoldsDir, "events.json"),
    JSON.stringify(
      {
        description: "事件结构骨架。每条事件都应带章节范围和防剧透安全摘要。",
        fields: {
          id: "事件唯一 ID",
          title: "事件名",
          startChapter: 1,
          endChapter: 3,
          spoilerSafeSummary: "截至当前章节段可以公开展示的摘要",
          characterIds: ["character-id"],
          organizationIds: ["organization-id"],
          pathwayIds: ["pathway-id"],
        },
        items: [],
      },
      null,
      2,
    ),
    "utf8",
  );

  fs.writeFileSync(
    path.join(scaffoldsDir, "organizations.json"),
    JSON.stringify(
      {
        description: "组织结构骨架。记录首次出现章节和阶段性公开信息。",
        fields: {
          id: "组织唯一 ID",
          name: "组织名",
          firstMentionChapter: 1,
          tags: ["官方", "教会", "隐秘组织"],
          snapshots: [
            {
              startChapter: 1,
              endChapter: 30,
              publicSummary: "截至该章节段可公开展示的组织说明",
              relatedCharacterIds: ["character-id"],
            },
          ],
        },
        items: [],
      },
      null,
      2,
    ),
    "utf8",
  );

  fs.writeFileSync(
    path.join(outputDir, "README.md"),
    [
      "# 数据说明",
      "",
      "- `meta.json`: 小说基础统计信息。",
      "- `normalized/lord-of-the-mysteries.utf8.txt`: 转码后的 UTF-8 原文。",
      "- `chapters/index.json`: 分部、分章索引。",
      "- `chapters/chapter-XXXX.json`: 每章正文与元数据。",
      "- `scaffolds/characters.json`: 角色数据骨架。",
      "- `scaffolds/pathways.json`: 途径数据骨架。",
      "- `scaffolds/events.json`: 事件数据骨架。",
      "- `scaffolds/organizations.json`: 组织数据骨架。",
      "",
      "这层数据的目的不是直接喂给页面，而是先把原文标准化，便于后续做章节级防剧透整理。",
      "",
    ].join("\n"),
    "utf8",
  );

  console.log(`Generated dataset with ${chapterRecords.length} chapters across ${partRecords.length} parts.`);
}

main();
