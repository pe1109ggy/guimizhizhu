const appState = {
  currentView: "home",
  currentChapter: 120,
  strictMode: true,
  selectedCharacterId: "klein",
  selectedPathwayId: "seer",
  recentCharacters: ["klein", "audrey", "dunn", "leonard"],
  characterFilter: {
    query: "",
    status: "all",
    pathway: "all",
  },
  searchComposition: false,
  characterFilterComposition: false,
};

const TOTAL_CHAPTERS = 1394;

const chapterMeta = [
  { max: 213, label: "第一部 小丑" },
  { max: 482, label: "第二部 无面人" },
  { max: 732, label: "第三部 旅行家" },
  { max: 946, label: "第四部 不死者" },
  { max: 1150, label: "第五部 红祭司" },
  { max: TOTAL_CHAPTERS, label: "第六部 逐光者" },
];

const fallbackPathways = [
  {
    id: "seer",
    name: "占卜家",
    intro: "以占卜、仪式与扮演为核心的途径，适合用来理解主线中的神秘学实践。",
    keywords: ["占卜", "仪式", "扮演", "灵性"],
    revealChapter: 1,
    sequences: [
      { number: 9, name: "占卜家", revealChapter: 1 },
      { number: 8, name: "小丑", revealChapter: 55 },
      { number: 7, name: "魔术师", revealChapter: 140 },
      { number: 6, name: "无面人", revealChapter: 320 },
      { number: 5, name: "秘偶大师", revealChapter: 620 },
    ],
  },
  {
    id: "spectator",
    name: "观众",
    intro: "偏向心理观察、情绪引导与社交场景掌控的途径。",
    keywords: ["观察", "情绪", "心理", "社交"],
    revealChapter: 20,
    sequences: [
      { number: 9, name: "观众", revealChapter: 20 },
      { number: 8, name: "读心者", revealChapter: 180 },
      { number: 7, name: "心理医生", revealChapter: 520 },
    ],
  },
  {
    id: "sleepless",
    name: "不眠者",
    intro: "与黑夜体系高度相关，常见于教会力量与官方行动中。",
    keywords: ["黑夜", "梦境", "守护", "安抚"],
    revealChapter: 1,
    sequences: [
      { number: 9, name: "不眠者", revealChapter: 1 },
      { number: 8, name: "午夜诗人", revealChapter: 80 },
      { number: 7, name: "梦魇", revealChapter: 150 },
    ],
  },
  {
    id: "apprentice",
    name: "学徒",
    intro: "与空间、门径相关的途径，前期信息揭露较少。",
    keywords: ["空间", "旅行", "门", "跳跃"],
    revealChapter: 90,
    sequences: [
      { number: 9, name: "学徒", revealChapter: 90 },
      { number: 8, name: "戏法大师", revealChapter: 420 },
    ],
  },
  {
    id: "sailor",
    name: "水手",
    intro: "与海洋、风暴和正面作战能力相关的途径，常给人经验丰富、行动强硬的印象。",
    keywords: ["海洋", "风暴", "战斗", "航行"],
    revealChapter: 20,
    sequences: [
      { number: 9, name: "水手", revealChapter: 20 },
      { number: 8, name: "挑衅者", revealChapter: 260 },
    ],
  },
];

const fallbackCharacters = [
  {
    id: "klein",
    name: "克莱恩·莫雷蒂",
    aliases: ["周明瑞", "莫雷蒂"],
    firstAppearanceChapter: 1,
    pathwayId: "seer",
    importance: "主角",
    organizations: ["值夜者", "塔罗会"],
    snapshots: [
      {
        start: 1,
        end: 54,
        status: "alive",
        sequence: 9,
        summary: "一名卷入非凡事件的年轻人，开始接触神秘世界并尝试自保。",
        memories: [
          "第 1 章起：在离奇事件后开启新的生活线索。",
          "前期逐步接触值夜者与非凡知识。",
          "开始学习占卜、仪式与基础神秘学规则。",
        ],
        publicIdentities: ["普通青年", "非凡者新人"],
        relations: ["与邓恩建立上下级与信任关系", "与伦纳德形成并肩搭档氛围"],
      },
      {
        start: 55,
        end: 1394,
        status: "alive",
        sequence: 8,
        summary: "逐步掌握占卜家途径能力，开始在多个身份之间周旋。",
        memories: [
          "第 55 章后：能力与处事方式明显成长。",
          "开始更主动地处理线索和危险人物。",
          "与塔罗会相关的联系逐渐重要。",
        ],
        publicIdentities: ["值夜者成员", "占卜家途径非凡者"],
        relations: ["与奥黛丽开始形成稳定联系", "与值夜者核心成员关系加深"],
      },
    ],
    timeline: [
      { chapter: 1, title: "首次登场", detail: "卷入异常事件，进入神秘学叙事起点。" },
      { chapter: 18, title: "接触体系", detail: "开始系统性了解非凡世界的规则。" },
      { chapter: 55, title: "序列变化", detail: "占卜家途径能力进入新阶段。" },
    ],
  },
  {
    id: "dunn",
    name: "邓恩·史密斯",
    aliases: ["队长"],
    firstAppearanceChapter: 2,
    pathwayId: "sleepless",
    importance: "核心配角",
    organizations: ["值夜者", "黑夜教会"],
    deathChapter: 210,
    snapshots: [
      {
        start: 2,
        end: 149,
        status: "alive",
        sequence: 7,
        summary: "值夜者小队队长，可靠沉稳，是主角前期的重要引路人。",
        memories: [
          "前期负责带领主角接触官方非凡体系。",
          "在调查与收容事件中承担主心骨角色。",
          "兼具守护者与执行者气质。",
        ],
        publicIdentities: ["值夜者队长"],
        relations: ["是克莱恩前期最重要的指导者之一"],
      },
      {
        start: 150,
        end: 209,
        status: "alive",
        sequence: 7,
        summary: "随着案件升级，他承担的压力与危险明显增加。",
        memories: [
          "面对更复杂案件时仍维持团队稳定。",
          "与主角的默契和信任继续加深。",
        ],
        publicIdentities: ["值夜者队长"],
        relations: ["与克莱恩形成更深的作战配合"],
      },
      {
        start: 210,
        end: 1394,
        status: "dead",
        sequence: 7,
        summary: "截至当前章节已确认死亡，是前期剧情的重要情感节点。",
        memories: [
          "在前期长期承担守护与引导角色。",
          "他的离场会显著改变主角对世界与责任的理解。",
        ],
        publicIdentities: ["已故值夜者队长"],
        relations: ["对克莱恩影响深远"],
      },
    ],
    timeline: [
      { chapter: 2, title: "首次登场", detail: "以队长身份出现，负责值夜者事务。" },
      { chapter: 96, title: "案件升级", detail: "开始承接更高压的任务线。" },
      { chapter: 210, title: "确认死亡", detail: "成为前期情绪与剧情的重要转折。" },
    ],
  },
  {
    id: "audrey",
    name: "奥黛丽·霍尔",
    aliases: ["正义"],
    firstAppearanceChapter: 16,
    pathwayId: "spectator",
    importance: "核心配角",
    organizations: ["塔罗会", "霍尔家族"],
    snapshots: [
      {
        start: 16,
        end: 179,
        status: "alive",
        sequence: 9,
        summary: "出身优渥、观察力敏锐的少女，在神秘世界中保持好奇与成长。",
        memories: [
          "首次亮相时就具备鲜明的社交与观察特质。",
          "在塔罗会中的存在感逐渐提升。",
          "常作为读者理解上流社交圈与观众途径的窗口。",
        ],
        publicIdentities: ["贵族少女", "塔罗会成员"],
        relations: ["与克莱恩保持稳定的隐秘合作"],
      },
      {
        start: 180,
        end: 1394,
        status: "alive",
        sequence: 8,
        summary: "逐步成长为更成熟的观众途径非凡者，在局势中愈发重要。",
        memories: [
          "能力进阶后，处理复杂局面的能力提升。",
          "在关系网络与情报层面变得更关键。",
        ],
        publicIdentities: ["塔罗会成员", "观众途径非凡者"],
        relations: ["与塔罗会核心成员配合更紧密"],
      },
    ],
    timeline: [
      { chapter: 16, title: "首次登场", detail: "以贵族少女身份进入视野。" },
      { chapter: 33, title: "塔罗会活跃", detail: "在集会中逐渐形成稳定角色。" },
      { chapter: 180, title: "序列变化", detail: "观众途径公开信息增多。" },
    ],
  },
  {
    id: "leonard",
    name: "伦纳德·米切尔",
    aliases: ["诗人同学"],
    firstAppearanceChapter: 5,
    pathwayId: "sleepless",
    importance: "核心配角",
    organizations: ["值夜者"],
    snapshots: [
      {
        start: 5,
        end: 80,
        status: "alive",
        sequence: 8,
        summary: "值夜者成员，气质松弛又敏锐，是前期非常有辨识度的同伴角色。",
        memories: [
          "以轻松随性的风格缓和紧张氛围。",
          "与主角互动频繁，配合度高。",
        ],
        publicIdentities: ["值夜者成员"],
        relations: ["与克莱恩关系逐步亲近"],
      },
      {
        start: 81,
        end: 1394,
        status: "alive",
        sequence: 7,
        summary: "能力与戏份都进一步加强，是主线中持续重要的人物。",
        memories: [
          "在多个关键事件中参与度上升。",
          "与主角之间形成更复杂也更稳定的默契。",
        ],
        publicIdentities: ["值夜者成员", "不眠者途径非凡者"],
        relations: ["与主角长期保持强联系"],
      },
    ],
    timeline: [
      { chapter: 5, title: "首次登场", detail: "作为值夜者成员进入视野。" },
      { chapter: 81, title: "序列变化", detail: "能力公开信息更完整。" },
    ],
  },
  {
    id: "alger",
    name: "阿尔杰·威尔逊",
    aliases: ["倒吊人"],
    firstAppearanceChapter: 20,
    pathwayId: "sailor",
    importance: "重要配角",
    organizations: ["塔罗会"],
    snapshots: [
      {
        start: 20,
        end: 1394,
        status: "alive",
        sequence: null,
        summary: "在塔罗会中较早展现出经验感与情报价值的人物。",
        memories: [
          "在交流中体现对神秘世界更熟悉的一面。",
          "经常承担提供信息与视角补充的作用。",
        ],
        publicIdentities: ["塔罗会成员"],
        relations: ["与克莱恩是隐秘合作关系"],
      },
    ],
    timeline: [
      { chapter: 20, title: "首次登场", detail: "在塔罗会场景中出现。" },
    ],
  },
];

const fallbackWorldData = {
  foundations: [
    "这是一个蒸汽、神秘学与教会力量交织的世界。",
    "非凡者通过途径与序列成长，但知识、力量与风险总是绑定出现。",
    "很多设定不是一次讲完，而是通过章节逐步揭示。",
  ],
  deities: [
    { name: "黑夜女神", chapter: 1, summary: "与值夜者和前期主线关系极深的重要正神。", tags: ["正神", "教会"] },
    { name: "真实造物主", chapter: 64, summary: "前期以危险和禁忌色彩进入叙事的重要神灵名号。", tags: ["神灵", "禁忌"] },
  ],
  organizations: [
    { name: "值夜者", chapter: 1, summary: "官方超凡行动力量之一，承担调查、守护与收容职责。", related: ["克莱恩", "邓恩", "伦纳德"] },
    { name: "塔罗会", chapter: 20, summary: "围绕隐秘集会展开的人物网络，是主线理解的重要结构。", related: ["克莱恩", "奥黛丽", "阿尔杰"] },
    { name: "黑夜教会", chapter: 1, summary: "与不眠者体系和守护秩序密切相关的重要教会力量。", related: ["邓恩", "伦纳德"] },
  ],
  locations: [
    { name: "廷根市", chapter: 1, summary: "前期主线的重要舞台，承载大量关键人物关系与案件。 " },
    { name: "贝克兰德", chapter: 220, summary: "更复杂、更庞大的主线城市空间。" },
  ],
  concepts: [
    { name: "封印物", chapter: 19, summary: "需要被严格保密和管理的危险非凡物品。", tags: ["非凡物品", "危险"] },
    { name: "序列", chapter: 22, summary: "理解非凡者成长路线的核心概念。", tags: ["体系", "非凡"] },
  ],
  sealedArtifacts: [],
  currentVolumeNotes: [
    "当前卷的公开信息主要围绕角色关系、组织行动和封印物体系展开。",
    "途径、魔药和封印物会随着章节推进逐步公开。",
    "页面内容始终以当前章节前已明确公开的信息为边界。",
  ],
};

const fallbackEvents = [
  { title: "前期异常事件", chapterStart: 1, chapterEnd: 18, safeSummary: "主角正式卷入神秘世界，开启调查与自保线。" },
  { title: "塔罗会形成稳定结构", chapterStart: 20, chapterEnd: 60, safeSummary: "隐秘集会逐渐成为人物与情报的关键连接点。" },
  { title: "值夜者主线压力提升", chapterStart: 90, chapterEnd: 210, safeSummary: "案件密度与风险等级上升，前期团队关系被进一步考验。" },
];

const externalData = window.CW_DATA || {};
const coverageChapter = externalData.coverageChapter || 0;
const coverageLabel = externalData.coverageLabel || "";
const pathways = externalData.pathways || fallbackPathways;
const characters = externalData.characters || fallbackCharacters;
const worldData = externalData.worldData || fallbackWorldData;
const events = externalData.events || fallbackEvents;

const el = {
  progressLabel: document.getElementById("progress-label"),
  chapterRange: document.getElementById("chapter-range"),
  chapterInput: document.getElementById("chapter-input"),
  strictToggle: document.getElementById("strict-mode-toggle"),
  navItems: [...document.querySelectorAll(".nav-item")],
  views: [...document.querySelectorAll(".view")],
  search: document.getElementById("global-search"),
  searchResults: document.getElementById("search-results"),
  recentCharacters: document.getElementById("recent-characters"),
};

function getArcLabel(chapter) {
  return chapterMeta.find((item) => chapter <= item.max)?.label || "当前进度";
}

function renderCoverageBanner() {
  if (!coverageChapter) return "";

  if (appState.currentChapter > coverageChapter) {
    return `
      <div class="coverage-banner">
        <strong>当前阅读进度超过已整理范围</strong>
        <p class="muted">真实内容目前只整理到第 ${coverageChapter} 章。你现在继续查看后续章节时，页面会保留已整理内容，但不会假装后面的角色状态和事件已经补完。</p>
      </div>
    `;
  }

  return `
    <div class="coverage-banner">
      <strong>${coverageLabel || `真实内容已整理到第 ${coverageChapter} 章`}</strong>
      <p class="muted">当前页面优先展示基于原文整理的前期真实数据，后续章节仍会按这个边界继续补录。</p>
    </div>
  `;
}

function getKnownDeities() {
  return (worldData.deities || []).filter((item) => item.chapter <= appState.currentChapter);
}

function getKnownConcepts() {
  return (worldData.concepts || []).filter((item) => item.chapter <= appState.currentChapter);
}

function getKnownOrganizations() {
  return (worldData.organizations || []).filter((item) => item.chapter <= appState.currentChapter);
}

function getKnownLocations() {
  return (worldData.locations || []).filter((item) => item.chapter <= appState.currentChapter);
}

function getKnownSealedArtifacts() {
  return (worldData.sealedArtifacts || []).filter((item) => item.chapter <= appState.currentChapter);
}

function getRecentLoreUnlocks(windowSize = 40) {
  const minChapter = Math.max(1, appState.currentChapter - windowSize);
  const items = [];

  getKnownPathways()
    .filter((item) => item.revealChapter >= minChapter)
    .forEach((item) => {
      items.push({
        type: "途径",
        chapter: item.revealChapter,
        title: item.name,
        summary: item.intro,
      });
    });

  getKnownDeities()
    .filter((item) => item.chapter >= minChapter)
    .forEach((item) => {
      items.push({
        type: "神灵",
        chapter: item.chapter,
        title: item.name,
        summary: item.summary,
      });
    });

  getKnownConcepts()
    .filter((item) => item.chapter >= minChapter)
    .forEach((item) => {
      items.push({
        type: "设定",
        chapter: item.chapter,
        title: item.name,
        summary: item.summary,
      });
    });

  getKnownOrganizations()
    .filter((item) => item.chapter >= minChapter)
    .forEach((item) => {
      items.push({
        type: "组织",
        chapter: item.chapter,
        title: item.name,
        summary: item.summary,
      });
    });

  getKnownSealedArtifacts()
    .filter((item) => item.chapter >= minChapter)
    .forEach((item) => {
      items.push({
        type: "封印物",
        chapter: item.chapter,
        title: item.name,
        summary: item.summary,
      });
    });

  return items.sort((a, b) => b.chapter - a.chapter).slice(0, 6);
}

function getKnownPathways() {
  return pathways.filter((pathway) => pathway.revealChapter <= appState.currentChapter);
}

function getCharacterSnapshot(character) {
  return (
    character.snapshots.find(
      (snapshot) =>
        snapshot.start <= appState.currentChapter && appState.currentChapter <= snapshot.end,
    ) || character.snapshots[0]
  );
}

function getCharacterStatusClass(status) {
  if (status === "dead") return "status-dead";
  if (status === "missing") return "status-missing";
  return "status-live";
}

function getCharacterStatusLabel(status) {
  if (status === "dead") return "已故";
  if (status === "missing") return "失踪";
  return "存活";
}

function getPathwayName(pathwayId) {
  return pathways.find((item) => item.id === pathwayId)?.name || "未知途径";
}

function formatSequence(snapshot) {
  if (!snapshot) return "序列未知";
  if (snapshot.sequence && snapshot.sequenceName) return `序列 ${snapshot.sequence} · ${snapshot.sequenceName}`;
  if (snapshot.sequence) return `序列 ${snapshot.sequence}`;
  if (snapshot.sequenceName) return snapshot.sequenceName;
  return "序列未知";
}

function getKnownCharacters() {
  return characters
    .filter((character) => character.firstAppearanceChapter <= appState.currentChapter)
    .map((character) => ({ ...character, current: getCharacterSnapshot(character) }));
}

function upsertRecentCharacter(id) {
  appState.recentCharacters = [id, ...appState.recentCharacters.filter((item) => item !== id)].slice(0, 5);
}

function renderRecentCharacters() {
  const items = appState.recentCharacters
    .map((id) => characters.find((item) => item.id === id))
    .filter(Boolean)
    .map((character) => {
      const snapshot = getCharacterSnapshot(character);
      return `
        <button class="mini-pill recent-character" data-character-id="${character.id}">
          <span>${character.name}</span>
          <span class="${getCharacterStatusClass(snapshot.status)}">${getCharacterStatusLabel(snapshot.status)}</span>
        </button>
      `;
    })
    .join("");
  el.recentCharacters.innerHTML = items || `<p class="muted">暂无最近查看</p>`;
  document.querySelectorAll(".recent-character").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedCharacterId = button.dataset.characterId;
      setView("characters");
    });
  });
}

function renderHome() {
  const knownCharacters = getKnownCharacters();
  const knownPathways = getKnownPathways();
  const knownOrganizations = getKnownOrganizations();
  const knownDeities = getKnownDeities();
  const knownConcepts = getKnownConcepts();
  const knownSealedArtifacts = getKnownSealedArtifacts();
  const recentEvents = events.filter((event) => event.chapterStart <= appState.currentChapter).slice(-3);
  const recentLoreUnlocks = getRecentLoreUnlocks();
  const notableChanges = knownCharacters
    .flatMap((character) =>
      character.timeline
        .filter((item) => item.chapter <= appState.currentChapter)
        .slice(-1)
        .map((item) => ({ character: character.name, ...item })),
    )
    .sort((a, b) => b.chapter - a.chapter)
    .slice(0, 4);

  document.getElementById("view-home").innerHTML = `
    <article class="hero-card">
      <div class="hero-grid">
        <div>
          <p class="eyebrow">Spoiler-safe Archive</p>
          <h2>第 ${appState.currentChapter} 章视角下的诡秘档案</h2>
          <p class="muted">
            当前原型会把角色、途径、组织与事件都限制在你已经读到的章节范围内，避免提前暴露后续身份、晋升与死亡信息。
          </p>
          ${renderCoverageBanner()}
          <div class="chip-row">
            <span class="chip active">${appState.strictMode ? "严格防剧透已开启" : "普通模式"}</span>
            <span class="chip">${getArcLabel(appState.currentChapter)}</span>
            <span class="chip">已知角色 ${knownCharacters.length}</span>
            <span class="chip">已知途径 ${knownPathways.length}</span>
            <span class="chip">已知神灵 ${knownDeities.length}</span>
          </div>
        </div>
        <div class="panel">
          <p class="eyebrow">Current Scope</p>
          <div class="note-list">
            <div class="note-card">
              <h3>当前公开范围</h3>
              <p class="muted">角色、组织、途径、封印物和设定词条都会按章节逐步开放，不会提前展示后续信息。</p>
            </div>
            <div class="note-card">
              <h3>资料组织方式</h3>
              <p class="muted">角色页偏人物档案，途径页偏序列结构，世界观页偏神灵、组织、地区与封印物索引。</p>
            </div>
          </div>
        </div>
      </div>
      <div class="stat-grid">
        <div class="stat-card"><span class="eyebrow">当前卷阶段</span><strong>${getArcLabel(appState.currentChapter)}</strong></div>
        <div class="stat-card"><span class="eyebrow">已解锁角色</span><strong>${knownCharacters.length}</strong></div>
        <div class="stat-card"><span class="eyebrow">已知途径</span><strong>${knownPathways.length}</strong></div>
        <div class="stat-card"><span class="eyebrow">组织 / 设定 / 封印物</span><strong>${knownOrganizations.length} / ${knownConcepts.length} / ${knownSealedArtifacts.length}</strong></div>
      </div>
    </article>

    <section class="two-column">
      <div class="page-grid">
        <div class="page-header">
          <div>
            <p class="eyebrow">Recent Characters</p>
            <h2>最近查看角色</h2>
          </div>
        </div>
        <div class="card-grid">
          ${knownCharacters
            .filter((character) => appState.recentCharacters.includes(character.id))
            .map(renderCharacterCard)
            .join("")}
        </div>
      </div>

      <div class="page-grid">
        <div class="page-header">
          <div>
            <p class="eyebrow">Notable Shifts</p>
            <h2>本阶段重要人物变化</h2>
          </div>
        </div>
        <div class="timeline">
          ${notableChanges
            .map(
              (change) => `
                <div class="timeline-item">
                  <strong>第 ${change.chapter} 章 · ${change.character}</strong>
                  <p>${change.title}</p>
                  <p class="muted">${change.detail}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="two-column" style="margin-top: 18px;">
      <div class="page-grid">
        <div class="page-header">
          <div>
            <p class="eyebrow">Events</p>
            <h2>本阶段关键事件</h2>
          </div>
        </div>
        <div class="event-list">
          ${recentEvents
            .map(
              (event) => `
                <article class="event-card">
                  <h3>${event.title}</h3>
                  <p class="muted">${event.safeSummary}</p>
                  <span class="chip">第 ${event.chapterStart} - ${event.chapterEnd} 章</span>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>

      <div class="page-grid">
        <div class="page-header">
          <div>
            <p class="eyebrow">Lore Unlocks</p>
            <h2>本阶段新公开设定</h2>
          </div>
        </div>
        <div class="event-list">
          ${recentLoreUnlocks
            .map(
              (item) => `
                <article class="event-card">
                  <p class="eyebrow">第 ${item.chapter} 章 · ${item.type}</p>
                  <h3>${item.title}</h3>
                  <p class="muted">${item.summary}</p>
                </article>
              `,
            )
            .join("") || `<p class="muted">当前章节附近暂无新公开设定。</p>`}
        </div>
      </div>
    </section>
  `;

  bindCharacterCards();
}

function renderCharacterCard(character) {
  const current = character.current || getCharacterSnapshot(character);
  const statusLabel = getCharacterStatusLabel(current.status);
  const pathwayName =
    character.pathwayId && pathways.some((item) => item.id === character.pathwayId && item.revealChapter <= appState.currentChapter)
      ? getPathwayName(character.pathwayId)
      : "未知途径";
  return `
    <article class="character-card open-character" data-character-id="${character.id}">
      <div class="character-summary">
        <div class="avatar ${current.status === "dead" ? "dead" : ""}">${character.name.slice(0, 1)}</div>
        <div>
          <h3>${character.name}</h3>
          <p class="muted">${character.aliases.join(" / ")}</p>
          <span class="status-pill ${getCharacterStatusClass(current.status)}">${statusLabel}</span>
        </div>
      </div>
      <div class="divider"></div>
      <p><strong>${pathwayName}</strong> / ${formatSequence(current)}</p>
      <p class="muted">${current.summary}</p>
    </article>
  `;
}

function bindCharacterCards() {
  document.querySelectorAll(".open-character").forEach((card) => {
    card.addEventListener("click", () => {
      appState.selectedCharacterId = card.dataset.characterId;
      upsertRecentCharacter(card.dataset.characterId);
      if (appState.currentView !== "characters") setView("characters");
      else render();
    });
  });
}

function renderCharacters() {
  const knownCharacters = getKnownCharacters();
  const pathwayOptions = [
    { value: "all", label: "全部途径" },
    ...getKnownPathways().map((pathway) => ({ value: pathway.id, label: pathway.name })),
  ];

  const filtered = knownCharacters.filter((character) => {
    const matchesQuery =
      !appState.characterFilter.query ||
      `${character.name} ${character.aliases.join(" ")}`.toLowerCase().includes(appState.characterFilter.query.toLowerCase());
    const matchesStatus =
      appState.characterFilter.status === "all" || character.current.status === appState.characterFilter.status;
    const matchesPathway =
      appState.characterFilter.pathway === "all" || character.pathwayId === appState.characterFilter.pathway;
    return matchesQuery && matchesStatus && matchesPathway;
  });

  const selectedCharacter =
    knownCharacters.find((character) => character.id === appState.selectedCharacterId) || filtered[0] || knownCharacters[0];

  if (selectedCharacter) {
    appState.selectedCharacterId = selectedCharacter.id;
    upsertRecentCharacter(selectedCharacter.id);
  }

  const current = selectedCharacter ? selectedCharacter.current : null;

  document.getElementById("view-characters").innerHTML = `
    <div class="page-header">
      <div>
        <p class="eyebrow">Character Archive</p>
        <h2>角色档案</h2>
      </div>
      <p class="muted">只显示第 ${appState.currentChapter} 章前已登场、已公开的信息。</p>
    </div>
    ${renderCoverageBanner()}

    <section class="character-layout">
      <aside class="page-grid character-sidebar">
        <div class="filter-stack">
          <label class="filter-block">
            <span class="eyebrow">搜索角色</span>
            <input id="character-filter-query" type="search" value="${appState.characterFilter.query}" placeholder="输入角色名或别名" />
          </label>
          <label class="filter-block">
            <span class="eyebrow">生存状态</span>
            <select id="character-filter-status" class="filter-select">
              <option value="all" ${appState.characterFilter.status === "all" ? "selected" : ""}>全部状态</option>
              <option value="alive" ${appState.characterFilter.status === "alive" ? "selected" : ""}>存活</option>
              <option value="missing" ${appState.characterFilter.status === "missing" ? "selected" : ""}>失踪</option>
              <option value="dead" ${appState.characterFilter.status === "dead" ? "selected" : ""}>已故</option>
            </select>
          </label>
          <label class="filter-block">
            <span class="eyebrow">所属途径</span>
            <select id="character-filter-pathway" class="filter-select">
              ${pathwayOptions
                .map(
                  (option) =>
                    `<option value="${option.value}" ${
                      appState.characterFilter.pathway === option.value ? "selected" : ""
                    }>${option.label}</option>`,
                )
                .join("")}
            </select>
          </label>
        </div>
        <div class="character-filter-meta">
          <span class="chip">当前可见 ${filtered.length} 人</span>
          <span class="chip">${getArcLabel(appState.currentChapter)}</span>
        </div>
        <div class="card-grid character-card-grid">
          ${filtered.map(renderCharacterCard).join("") || `<p class="muted">当前筛选下没有角色。</p>`}
        </div>
      </aside>

      <section class="page-grid character-detail-pane">
        ${
          selectedCharacter && current
            ? `
          <article class="panel character-hero-panel">
            <div class="character-summary">
              <div class="avatar ${current.status === "dead" ? "dead" : ""}">${selectedCharacter.name.slice(0, 1)}</div>
              <div>
                <p class="eyebrow">Character Overview</p>
                <h2>${selectedCharacter.name}</h2>
                <p class="muted">${selectedCharacter.aliases.join(" / ")}</p>
                <div class="chip-row">
                  <span class="status-pill ${getCharacterStatusClass(current.status)}">${getCharacterStatusLabel(current.status)}</span>
                  <span class="chip">${selectedCharacter.pathwayId ? getPathwayName(selectedCharacter.pathwayId) : "未知途径"}</span>
                  <span class="chip">${formatSequence(current)}</span>
                  <span class="chip">首次登场 第 ${selectedCharacter.firstAppearanceChapter} 章</span>
                </div>
              </div>
            </div>
            <div class="divider"></div>
            <p class="muted">${current.summary}</p>
          </article>

          <div class="character-detail-grid">
            <article class="panel memory-panel">
              <p class="eyebrow">Profile</p>
              <h3>人物信息</h3>
              <div class="timeline">
                <div class="timeline-item">
                  <strong>角色定位</strong>
                  <p class="muted">${selectedCharacter.importance || "未标注"}</p>
                </div>
                <div class="timeline-item">
                  <strong>首次登场</strong>
                  <p class="muted">第 ${selectedCharacter.firstAppearanceChapter} 章</p>
                </div>
                <div class="timeline-item">
                  <strong>当前状态</strong>
                  <p class="muted">${getCharacterStatusLabel(current.status)}${formatSequence(current) !== "序列未知" ? ` / ${formatSequence(current)}` : ""}</p>
                </div>
              </div>
            </article>
            <article class="panel identity-panel">
              <p class="eyebrow">Identity & Relations</p>
              <h3>身份、阵营与关系</h3>
              <div class="identity-grid">
                <div class="identity-item">
                  <strong>已知身份</strong>
                  <p class="muted">${current.publicIdentities.join(" / ")}</p>
                </div>
                <div class="identity-item">
                  <strong>所属组织</strong>
                  <p class="muted">${selectedCharacter.organizations.length ? selectedCharacter.organizations.join(" / ") : "当前章节前暂无明确组织归属"}</p>
                </div>
                <div class="identity-item">
                  <strong>重要关系</strong>
                  <p class="muted">${current.relations.join("；")}</p>
                </div>
              </div>
            </article>
          </div>

          <article class="panel">
            <p class="eyebrow">Timeline</p>
            <h3>状态时间线</h3>
            <div class="timeline">
              ${selectedCharacter.timeline
                .filter((item) => item.chapter <= appState.currentChapter)
                .map(
                  (item) => `
                    <div class="timeline-item">
                      <strong>第 ${item.chapter} 章 · ${item.title}</strong>
                      <p class="muted">${item.detail}</p>
                    </div>
                  `,
                )
                .join("")}
            </div>
          </article>
        `
            : `<article class="panel"><p class="muted">当前进度下还没有可展示的角色详情。</p></article>`
        }
      </section>
    </section>
  `;

  bindCharacterCards();
  const characterFilterQuery = document.getElementById("character-filter-query");
  characterFilterQuery?.addEventListener("compositionstart", () => {
    appState.characterFilterComposition = true;
  });
  characterFilterQuery?.addEventListener("compositionend", (event) => {
    appState.characterFilterComposition = false;
    appState.characterFilter.query = event.target.value;
    renderCharacters();
  });
  characterFilterQuery?.addEventListener("input", (event) => {
    if (appState.characterFilterComposition) return;
    appState.characterFilter.query = event.target.value;
    renderCharacters();
  });
  document.getElementById("character-filter-status")?.addEventListener("change", (event) => {
    appState.characterFilter.status = event.target.value;
    renderCharacters();
  });
  document.getElementById("character-filter-pathway")?.addEventListener("change", (event) => {
    appState.characterFilter.pathway = event.target.value;
    renderCharacters();
  });
}

function renderPathways() {
  const knownPathways = getKnownPathways();
  const selectedPathway = knownPathways.find((item) => item.id === appState.selectedPathwayId) || knownPathways[0];
  if (selectedPathway) appState.selectedPathwayId = selectedPathway.id;

  const relatedCharacters = getKnownCharacters().filter((character) => character.pathwayId === selectedPathway?.id);

  document.getElementById("view-pathways").innerHTML = `
    <div class="page-header">
      <div>
        <p class="eyebrow">Pathway Atlas</p>
        <h2>途径与序列</h2>
      </div>
      <p class="muted">未到当前章节仍未公开的序列信息会被隐藏或模糊处理。</p>
    </div>
    ${renderCoverageBanner()}

    <section class="pathway-detail-grid">
      <div class="pathway-grid">
        ${knownPathways
          .map(
            (pathway) => `
              <button class="pathway-card open-pathway" data-pathway-id="${pathway.id}">
                <p class="eyebrow">已知层级 ${pathway.sequences.filter((item) => item.revealChapter <= appState.currentChapter).length}</p>
                <h3>${pathway.name}</h3>
                <p class="muted">${pathway.keywords.join(" / ")}</p>
              </button>
            `,
          )
          .join("")}
      </div>

      ${
        selectedPathway
          ? `
        <article class="panel">
          <p class="eyebrow">Pathway Detail</p>
          <h2>${selectedPathway.name}</h2>
          <p class="muted">${selectedPathway.intro}</p>

          <div class="divider"></div>

          <h3>序列阶梯</h3>
          <div class="sequence-ladder">
            ${selectedPathway.sequences
              .map((sequence) => {
                const known = sequence.revealChapter <= appState.currentChapter;
                return `
                  <div class="sequence-item ${known ? "" : "locked"}">
                    <strong>序列 ${sequence.number}</strong>
                    <span>${
                      known
                        ? sequence.name
                        : appState.strictMode
                          ? "信息未公开"
                          : `${sequence.name} · 后续章节才会正式公开`
                    }</span>
                  </div>
                `;
              })
              .join("")}
          </div>

          <div class="divider"></div>

          <h3>已知关键词</h3>
          <div class="chip-row">
            ${selectedPathway.keywords.map((item) => `<span class="chip">${item}</span>`).join("")}
          </div>

          <div class="divider"></div>

          <h3>相关角色</h3>
          <div class="card-grid">
            ${relatedCharacters.map(renderCharacterCard).join("") || `<p class="muted">当前进度下暂无绑定角色。</p>`}
          </div>
        </article>
      `
          : `<article class="panel"><p class="muted">当前进度下还没有公开的途径信息。</p></article>`
      }
    </section>
  `;

  document.querySelectorAll(".open-pathway").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedPathwayId = button.dataset.pathwayId;
      renderPathways();
    });
  });
  bindCharacterCards();
}

function renderWorld() {
  const knownOrganizations = worldData.organizations.filter((item) => item.chapter <= appState.currentChapter);
  const knownLocations = worldData.locations.filter((item) => item.chapter <= appState.currentChapter);
  const knownDeities = getKnownDeities();
  const knownConcepts = getKnownConcepts();
  const knownSealedArtifacts = getKnownSealedArtifacts();

  document.getElementById("view-world").innerHTML = `
    <div class="page-header">
      <div>
        <p class="eyebrow">Lore Index</p>
        <h2>世界观索引</h2>
      </div>
      <p class="muted">所有说明都以“读到第 ${appState.currentChapter} 章为止能知道什么”为边界。</p>
    </div>
    ${renderCoverageBanner()}

    <article class="page-grid world-quick-nav">
      <div class="page-header">
        <div>
          <p class="eyebrow">Quick Jump</p>
          <h3>快速跳转</h3>
        </div>
        <p class="muted">点击标签可直接跳到对应区块。</p>
      </div>
      <div class="chip-row">
        <button class="chip world-jump" type="button" data-target="world-foundations">基础设定</button>
        <button class="chip world-jump" type="button" data-target="world-scope">当前卷范围</button>
        <button class="chip world-jump" type="button" data-target="world-deities">神灵</button>
        <button class="chip world-jump" type="button" data-target="world-concepts">设定词条</button>
        <button class="chip world-jump" type="button" data-target="world-artifacts">封印物</button>
        <button class="chip world-jump" type="button" data-target="world-organizations">组织</button>
        <button class="chip world-jump" type="button" data-target="world-locations">地区</button>
      </div>
    </article>

    <section class="world-grid">
      <article class="page-grid" id="world-foundations">
        <p class="eyebrow">Foundations</p>
        <h3>世界基础设定</h3>
        <div class="timeline">
          ${worldData.foundations.map((item) => `<div class="timeline-item"><p>${item}</p></div>`).join("")}
        </div>
      </article>

      <article class="page-grid" id="world-scope">
        <p class="eyebrow">Current Volume</p>
        <h3>当前卷公开范围</h3>
        <div class="note-list">
          ${worldData.currentVolumeNotes.map((item) => `<div class="note-card"><p class="muted">${item}</p></div>`).join("")}
        </div>
      </article>
    </section>

    <section class="two-column" style="margin-top: 18px;">
      <article class="page-grid" id="world-deities">
        <p class="eyebrow">Deities</p>
        <h3>神灵索引</h3>
        <div class="event-list">
          ${knownDeities
            .map(
              (item) => `
                <div class="event-card">
                  <h3>${item.name}</h3>
                  <p class="muted">${item.summary}</p>
                  <div class="chip-row">
                    <span class="chip">首次进入视野 第 ${item.chapter} 章</span>
                    ${(item.tags || []).map((tag) => `<span class="chip">${tag}</span>`).join("")}
                  </div>
                </div>
              `,
            )
            .join("")}
        </div>
      </article>

      <article class="page-grid" id="world-concepts">
        <p class="eyebrow">Concepts</p>
        <h3>核心设定词条</h3>
        <div class="event-list">
          ${knownConcepts
            .map(
              (item) => `
                <div class="event-card">
                  <h3>${item.name}</h3>
                  <p class="muted">${item.summary}</p>
                  <div class="chip-row">
                    <span class="chip">首次进入视野 第 ${item.chapter} 章</span>
                    ${(item.tags || []).map((tag) => `<span class="chip">${tag}</span>`).join("")}
                  </div>
                </div>
              `,
            )
            .join("")}
        </div>
      </article>
    </section>

    <section class="two-column" style="margin-top: 18px;">
      <article class="page-grid" id="world-artifacts">
        <p class="eyebrow">Sealed Artifacts</p>
        <h3>封印物索引</h3>
        <div class="event-list">
          ${knownSealedArtifacts
            .map(
              (item) => `
                <div class="event-card">
                  <h3>${item.name}</h3>
                  <p class="muted">${item.summary}</p>
                  <div class="chip-row">
                    <span class="chip">${item.code}</span>
                    <span class="chip">${item.level}</span>
                    <span class="chip">首次公开 第 ${item.chapter} 章</span>
                    ${(item.tags || []).map((tag) => `<span class="chip">${tag}</span>`).join("")}
                  </div>
                </div>
              `,
            )
            .join("") || `<p class="muted">当前进度下暂无封印物条目。</p>`}
        </div>
      </article>

      <article class="page-grid" id="world-organizations">
        <p class="eyebrow">Organizations</p>
        <h3>组织索引</h3>
        <div class="event-list">
          ${knownOrganizations
            .map(
              (item) => `
                <div class="event-card">
                  <h3>${item.name}</h3>
                  <p class="muted">${item.summary}</p>
                  <div class="chip-row">
                    <span class="chip">首次出现 第 ${item.chapter} 章</span>
                    ${item.related.map((name) => `<span class="chip">${name}</span>`).join("")}
                  </div>
                </div>
              `,
            )
            .join("")}
        </div>
      </article>
    </section>

    <section class="page-grid" id="world-locations" style="margin-top: 18px;">
      <p class="eyebrow">Locations</p>
      <h3>地区索引</h3>
      <div class="event-list">
        ${knownLocations
          .map(
            (item) => `
              <div class="event-card">
                <h3>${item.name}</h3>
                <p class="muted">${item.summary}</p>
                <span class="chip">首次出现 第 ${item.chapter} 章</span>
              </div>
            `,
          )
          .join("")}
      </div>
    </section>
  `;

  document.querySelectorAll(".world-jump").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.target);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderReview() {
  const knownCharacters = getKnownCharacters();
  const knownOrganizations = getKnownOrganizations();
  const knownDeities = getKnownDeities();
  const knownConcepts = getKnownConcepts();
  const knownLocations = getKnownLocations();
  const newCharacters = knownCharacters.filter(
    (character) => character.firstAppearanceChapter >= Math.max(1, appState.currentChapter - 40),
  );
  const recentLoreUnlocks = getRecentLoreUnlocks(60);
  const recentTimeline = knownCharacters
    .flatMap((character) =>
      character.timeline
        .filter((item) => item.chapter <= appState.currentChapter && item.chapter >= Math.max(1, appState.currentChapter - 80))
        .map((item) => ({ ...item, name: character.name })),
    )
    .sort((a, b) => b.chapter - a.chapter)
    .slice(0, 6);

  document.getElementById("view-review").innerHTML = `
    <div class="page-header">
      <div>
        <p class="eyebrow">Chapter Review</p>
        <h2>章节回顾</h2>
      </div>
      <p class="muted">适合快速查看当前进度下已经公开的人物、组织、途径与设定。</p>
    </div>
    ${renderCoverageBanner()}

    <article class="hero-card">
      <div class="review-grid">
        <div>
          <p class="eyebrow">Review Snapshot</p>
          <h2>第 ${appState.currentChapter} 章前，你已经知道这些</h2>
          <div class="review-cards">
            <div class="stat-card"><span class="eyebrow">已知角色</span><strong>${knownCharacters.length}</strong></div>
            <div class="stat-card"><span class="eyebrow">已知组织</span><strong>${knownOrganizations.length}</strong></div>
            <div class="stat-card"><span class="eyebrow">已知途径</span><strong>${getKnownPathways().length}</strong></div>
            <div class="stat-card"><span class="eyebrow">神灵 / 设定</span><strong>${knownDeities.length} / ${knownConcepts.length}</strong></div>
            <div class="stat-card"><span class="eyebrow">地区索引</span><strong>${knownLocations.length}</strong></div>
          </div>
        </div>
        <div class="panel">
          <p class="eyebrow">Scope</p>
          <h3>当前进度公开范围</h3>
          <div class="timeline">
            <div class="timeline-item"><p>角色页显示人物状态、身份、组织归属和章节时间线。</p></div>
            <div class="timeline-item"><p>途径页显示当前章节前已经公开的序列结构与关联角色。</p></div>
            <div class="timeline-item"><p>世界观页汇总神灵、组织、地区、设定词条与封印物。</p></div>
          </div>
        </div>
      </div>
    </article>

    <section class="two-column">
      <article class="page-grid">
        <p class="eyebrow">New Faces</p>
        <h3>本阶段新登场角色</h3>
        <div class="card-grid">
          ${newCharacters.map(renderCharacterCard).join("") || `<p class="muted">本阶段暂无新角色。</p>`}
        </div>
      </article>

      <article class="page-grid">
        <p class="eyebrow">Recent Changes</p>
        <h3>本阶段角色状态变化</h3>
        <div class="timeline">
          ${recentTimeline
            .map(
              (item) => `
                <div class="timeline-item">
                  <strong>第 ${item.chapter} 章 · ${item.name}</strong>
                  <p>${item.title}</p>
                  <p class="muted">${item.detail}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </article>
    </section>

    <section class="page-grid" style="margin-top: 18px;">
      <p class="eyebrow">Lore Recap</p>
      <h3>本阶段新公开设定</h3>
      <div class="card-grid">
        ${recentLoreUnlocks
          .map(
            (item) => `
              <article class="event-card">
                <p class="eyebrow">第 ${item.chapter} 章 · ${item.type}</p>
                <h3>${item.title}</h3>
                <p class="muted">${item.summary}</p>
              </article>
            `,
          )
          .join("") || `<p class="muted">当前阶段暂无新的背景设定公开。</p>`}
      </div>
    </section>
  `;

  bindCharacterCards();
}

function renderSettings() {
  document.getElementById("view-settings").innerHTML = `
    <div class="page-header">
      <div>
        <p class="eyebrow">Preferences</p>
        <h2>设置</h2>
      </div>
      <p class="muted">这一页主要用于确认进度与防剧透策略，不承担复杂逻辑。</p>
    </div>
    ${renderCoverageBanner()}

    <section class="settings-grid">
      <article class="page-grid">
        <p class="eyebrow">Reading Progress</p>
        <h3>阅读进度设置</h3>
        <div class="setting-list">
          <label>
            <span>当前章节</span>
            <input id="settings-chapter-input" type="number" min="1" max="${TOTAL_CHAPTERS}" value="${appState.currentChapter}" />
          </label>
          <button id="settings-sync" class="primary-button" type="button">同步到全站</button>
        </div>
      </article>

      <article class="page-grid">
        <p class="eyebrow">Spoiler Control</p>
        <h3>剧透控制</h3>
          <div class="setting-list">
          <div class="note-card">
            <strong>严格防剧透</strong>
            <p class="muted">仅显示当前章节前明确公开的信息。</p>
            <button id="settings-strict-toggle" class="ghost-button" type="button">
              ${appState.strictMode ? "当前：开启" : "当前：关闭"}
            </button>
          </div>
          <div class="note-card">
            <strong>头像灰显规则</strong>
            <p class="muted">只有在当前章节之前确认死亡的角色才会变灰。</p>
          </div>
          <div class="note-card">
            <strong>普通模式效果</strong>
            <p class="muted">当前原型中，关闭严格模式后，途径页会显示后续序列名称提示，用于验证剧透边界交互。</p>
          </div>
        </div>
      </article>
    </section>
  `;

  document.getElementById("settings-sync")?.addEventListener("click", () => {
    const value = Number(document.getElementById("settings-chapter-input").value);
    updateChapter(value);
  });
  document.getElementById("settings-strict-toggle")?.addEventListener("click", () => {
    appState.strictMode = !appState.strictMode;
    render();
  });
}

function renderSearchResults() {
  const query = el.search.value.trim().toLowerCase();
  if (!query) {
    el.searchResults.classList.add("hidden");
    el.searchResults.innerHTML = "";
    return;
  }

  const characterHits = getKnownCharacters().filter((character) =>
    `${character.name} ${character.aliases.join(" ")}`.toLowerCase().includes(query),
  );
  const pathwayHits = getKnownPathways().filter((pathway) => pathway.name.toLowerCase().includes(query));
  const deityHits = getKnownDeities().filter(
    (item) =>
      `${item.name} ${(item.tags || []).join(" ")} ${item.summary}`.toLowerCase().includes(query),
  );
  const conceptHits = getKnownConcepts().filter(
    (item) =>
      `${item.name} ${(item.tags || []).join(" ")} ${item.summary}`.toLowerCase().includes(query),
  );
  const sealedArtifactHits = getKnownSealedArtifacts().filter(
    (item) =>
      `${item.name} ${item.code} ${item.level} ${(item.tags || []).join(" ")} ${item.summary}`.toLowerCase().includes(query),
  );
  const organizationHits = worldData.organizations.filter(
    (item) =>
      item.chapter <= appState.currentChapter &&
      `${item.name} ${item.summary} ${(item.related || []).join(" ")}`.toLowerCase().includes(query),
  );
  const foundationHits = (worldData.foundations || [])
    .filter((item) => item.toLowerCase().includes(query))
    .map((item) => ({ summary: item }));
  const locationHits = (worldData.locations || []).filter(
    (item) => item.chapter <= appState.currentChapter && `${item.name} ${item.summary}`.toLowerCase().includes(query),
  );

  el.searchResults.classList.remove("hidden");
  el.searchResults.innerHTML = `
    <div class="page-header">
      <div>
        <p class="eyebrow">Search Result</p>
        <h2>搜索结果</h2>
      </div>
    </div>
    <div class="event-list">
      ${characterHits
        .map(
          (character) => `
            <button class="search-item open-character" data-character-id="${character.id}">
              <strong>角色 · ${character.name}</strong>
              <p class="muted">${character.current.summary}</p>
            </button>
          `,
        )
        .join("")}
      ${pathwayHits
        .map(
          (pathway) => `
            <button class="search-item open-search-pathway" data-pathway-id="${pathway.id}">
              <strong>途径 · ${pathway.name}</strong>
              <p class="muted">${pathway.intro}</p>
            </button>
          `,
        )
        .join("")}
      ${deityHits
        .map(
          (item) => `
            <div class="search-item">
              <strong>神灵 · ${item.name}</strong>
              <p class="muted">${item.summary}</p>
            </div>
          `,
        )
        .join("")}
      ${conceptHits
        .map(
          (item) => `
            <div class="search-item">
              <strong>设定 · ${item.name}</strong>
              <p class="muted">${item.summary}</p>
            </div>
          `,
        )
        .join("")}
      ${sealedArtifactHits
        .map(
          (item) => `
            <div class="search-item">
              <strong>封印物 · ${item.name}</strong>
              <p class="muted">${item.code} / ${item.level}</p>
              <p class="muted">${item.summary}</p>
            </div>
          `,
        )
        .join("")}
      ${organizationHits
        .map(
          (item) => `
            <div class="search-item">
              <strong>组织 · ${item.name}</strong>
              <p class="muted">${item.summary}</p>
            </div>
          `,
        )
        .join("")}
      ${locationHits
        .map(
          (item) => `
            <div class="search-item">
              <strong>地区 · ${item.name}</strong>
              <p class="muted">${item.summary}</p>
            </div>
          `,
        )
        .join("")}
      ${foundationHits
        .map(
          (item) => `
            <div class="search-item">
              <strong>背景设定</strong>
              <p class="muted">${item.summary}</p>
            </div>
          `,
        )
        .join("")}
      ${
        !characterHits.length &&
        !pathwayHits.length &&
        !deityHits.length &&
        !conceptHits.length &&
        !sealedArtifactHits.length &&
        !organizationHits.length &&
        !locationHits.length &&
        !foundationHits.length
          ? `<div class="search-item"><p class="muted">当前章节范围内没有匹配结果。</p></div>`
          : ""
      }
    </div>
  `;

  bindCharacterCards();
  document.querySelectorAll(".open-search-pathway").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedPathwayId = button.dataset.pathwayId;
      el.search.value = "";
      renderSearchResults();
      setView("pathways");
    });
  });
}

function setView(view) {
  appState.currentView = view;
  el.navItems.forEach((item) => item.classList.toggle("active", item.dataset.view === view));
  el.views.forEach((section) => section.classList.toggle("active", section.id === `view-${view}`));
  render();
}

function updateChapter(chapter) {
  const safeChapter = Math.max(1, Math.min(TOTAL_CHAPTERS, Number(chapter) || 1));
  appState.currentChapter = safeChapter;
  el.chapterRange.value = safeChapter;
  el.chapterInput.value = safeChapter;
  render();
}

function render() {
  el.progressLabel.textContent = `第 ${appState.currentChapter} 章`;
  el.strictToggle.textContent = appState.strictMode ? "严格防剧透" : "普通模式";
  renderRecentCharacters();
  renderHome();
  renderCharacters();
  renderPathways();
  renderWorld();
  renderReview();
  renderSettings();
  renderSearchResults();
}

el.navItems.forEach((item) => {
  item.addEventListener("click", () => setView(item.dataset.view));
});

el.chapterRange.addEventListener("input", (event) => {
  updateChapter(event.target.value);
});

el.chapterInput.addEventListener("change", (event) => {
  updateChapter(event.target.value);
});

el.strictToggle.addEventListener("click", () => {
  appState.strictMode = !appState.strictMode;
  render();
});

el.search.addEventListener("compositionstart", () => {
  appState.searchComposition = true;
});

el.search.addEventListener("compositionend", () => {
  appState.searchComposition = false;
  renderSearchResults();
});

el.search.addEventListener("input", () => {
  if (appState.searchComposition) return;
  renderSearchResults();
});

document.addEventListener("click", (event) => {
  if (!el.searchResults.contains(event.target) && event.target !== el.search) {
    if (!el.search.value.trim()) el.searchResults.classList.add("hidden");
  }
});

render();
