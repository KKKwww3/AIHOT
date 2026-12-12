// 这个行业的分类体系：类别、标签词表、公司（主体）名录，以及防止张冠李戴的身份词典。
// 模型按这里的词表打标签，主题页（topics.json）按标签归类，筛选栏按类别分组。
// 换行业时：类别的 key 会出现在网址里（/all?category=…），上线后就不要再改；标签和名录可以随时增减。

/**
 * 网页上的类别（筛选栏、卡片角标、RSS 分类订阅）。key 是网址和接口里的身份，上线后不要改。
 * section 是日报里的分节标题（几个类别可以共用一节，按这里的顺序排）；guide 告诉结构抽取模型这一类收什么、
 * 和相邻类别的边界在哪（总的归类原则写在 prompts/structure.md 里）。
 * commentary 标出评论类（观点）：日报写过的事又有评论类的后续报道，只占一行快讯（报道它的信源够多时除外）。
 * 没归上类的资料在日报里放进第一个 key 为 industry 的类别所在的节（没有就放最后一节）。
 * tagColor 是飞书推送卡片里跟在标题后面的这一类小标签的颜色（飞书 text_tag 的颜色名）。
 * feedLabel 是分类 RSS 标题里的名字（不写就用 label）。公开接口、RSS 和 MCP 里要把一类并进另一类发布，写在站点设置里（site/site.ts 的 PUBLIC_CATEGORIES）。
 */
export const CATEGORIES = [
  { key: "equipment", tagColor: "indigo", label: "设备", feedLabel: "设备与技术", section: "设备与技术", guide: "变压器、电抗器、套管、分接开关、绝缘材料、在线监测装置等设备本身的新产品、新型号、技术参数、工艺与试验进展。只有设备发布和技术变化归这里；工程建设归工程，公司订单归行业。" },
  { key: "projects", tagColor: "turquoise", label: "工程", feedLabel: "电网工程", section: "电网工程", guide: "特高压、变电站、输配电线路、新能源并网、数据中心供电、储能配套、工业负荷接入等工程的规划、核准、开工、投运、扩容和中标。重点是可确认的工程节点，不是设备参数。" },
  { key: "power", tagColor: "blue", label: "电力", feedLabel: "电力与能源", section: "电力与能源", guide: "发电、新能源、储能、数据中心供电、电力市场、公用事业和工业电气化等，只要与电网、变电站、变压器需求或运行有可解释的联系。发电技术本身没有电网传导路径时不归这里。" },
  { key: "industry", tagColor: "orange", label: "行业", feedLabel: "行业与市场", section: "行业与市场", guide: "已发生的公司经营、订单、产能、并购、融资、人事、出海、价格与供应链变化，以及真实事故和调查进展。公司发布设备仍归设备，不因发布方是公司就归行业。" },
  { key: "policy", tagColor: "cyan", label: "政策", feedLabel: "标准与政策", section: "标准与政策", guide: "IEC、IEEE、GB、电网公司标准、能效法规、招标规则、关税与监管政策的变化。标准解读和技术分析归这里；具体工程执行归工程。" },
  { key: "paper", tagColor: "violet", label: "论文", feedLabel: "论文研究", section: "论文研究", guide: "以新研究方法、试验设计、仿真和发现为核心的论文、技术报告或研究数据集。设备产品说明归设备，工程案例归工程。" },
  { key: "opinion", tagColor: "purple", label: "观点", section: "观点与趋势", guide: "重点是作者的解释、判断、预测、评论或访谈观点，没有新的设备、工程或经营事实。行业分析有明确新数据时仍可归行业。", commentary: true },
] as const satisfies ReadonlyArray<{ key: string; tagColor: string; label: string; feedLabel?: string; section: string; guide: string; commentary?: true }>;

/**
 * 这个行业最受关注的一类发布（示例行业是新设备）：日报报头的“N 个新设备”、改分类后修订已出的报告都按它数。
 * category 是类别，tag 是标签，两者都对上才算；unit 接在数字后面。
 * 没有这样一类的行业设成 null，报头就不显示这个数。
 */
export const RELEASE: { category: string; tag: string; unit: string } | null = { category: "equipment", tag: "设备发布", unit: "个新设备" };

/** 周报月报的总述可以直接写、不必在报道里找到出处的行业通用词（小写）。站名会自动算进去。 */
export const PLAIN_TERMS: readonly string[] = ["kv", "mva", "hvdc", "facts", "oltc", "gis", "gil", "iec", "ieee", "cigre", "ceo", "ipo"];

/**
 * 内容理解一步给每篇资料判的“内容类型”（写在 prompts/content-understanding.md 里，改了类型要同步改那份提示词）。
 * 评分提示词（prompts/selection-score.md）按类型给五个维度不同的权重。
 */
export const ITEM_TYPES = ["equipment_launch", "project_update", "company_event", "policy_standard", "research_paper", "opinion_analysis", "om_practice"] as const;

// ── 标签词表 ────────────────────────────────────────────────────────────────────────────

/** 每篇资料的第一个标签必须是这些“分类标签”之一。 */
export const CATEGORY_TAGS = [
  "设备发布", "工程动态", "行业动态", "政策/标准", "论文/研究", "运维/实践", "市场/出海", "供应链", "电力动态", "发电/新能源", "观点/趋势", "其他",
] as const;

/** 可选的主题标签。 */
export const TOPIC_TAGS = [
  "变压器", "电抗器", "套管", "分接开关", "绝缘材料", "在线监测", "HVDC", "FACTS", "新能源并网", "数据中心供电", "储能", "电网规划", "海外市场", "原材料", "智能制造", "发电", "电力市场", "工业电气化",
] as const;

/** 可选的实体标签（公司、机构、平台）。 */
export const ENTITY_TAGS = [
  "Hitachi Energy", "Siemens Energy", "GE Vernova", "ABB", "特变电工", "中国西电", "保变电气", "明阳电气", "思源电气", "国电南瑞", "许继电气", "平高电气", "Trench Group", "MR", "华明装备", "HD Hyundai Electric", "国家电网", "南方电网", "NextEra Energy", "Dominion Energy",
] as const;

/** 模型常写的近义词，统一成词表里的写法。 */
export const TAG_SYNONYMS: Readonly<Record<string, string>> = {
  新产品: "设备发布", 新品: "设备发布", 产品发布: "设备发布", 技术发布: "设备发布", 发布: "设备发布",
  工程: "工程动态", 项目: "工程动态", 中标: "工程动态", 投运: "工程动态", 开工: "工程动态", 并网: "工程动态",
  政策: "政策/标准", 标准: "政策/标准", 监管: "政策/标准", 法规: "政策/标准", 能效: "政策/标准",
  论文: "论文/研究", 研究: "论文/研究", paper: "论文/研究",
  运维: "运维/实践", 检修: "运维/实践", 实践: "运维/实践", 教程: "运维/实践", 故障: "运维/实践",
  出海: "市场/出海", 海外: "市场/出海", 订单: "市场/出海", 融资: "行业动态", 并购: "行业动态", 收购: "行业动态", 产能: "行业动态",
  供应链: "供应链", 原材料: "供应链", 铜价: "供应链", 硅钢: "供应链",
  电力: "电力动态", 公用事业: "电力动态", 发电: "发电/新能源", 新能源: "发电/新能源", 电力市场: "电力动态",
  趋势: "观点/趋势", 观点: "观点/趋势", 评论: "观点/趋势",
  行业: "行业动态", 动态: "行业动态", 公司: "行业动态",
};

/** 网页前端展示的标签名：把内部斜杠写法换成自然短词，null 表示不对读者展示（存储、接口与后台仍保留原标签）。 */
export const TAG_DISPLAY: Readonly<Record<string, string | null>> = {
  "政策/标准": "政策",
  "论文/研究": "论文",
  "运维/实践": "运维",
  "市场/出海": "出海",
  "观点/趋势": "观点",
  "发电/新能源": "发电与新能源",
};

// ── 公司与主体 ──────────────────────────────────────────────────────────────────────────

/**
 * 公司主题：id → 显示名、卡片上显示的标签（null 表示只用 entity:<id> 归类）、别名。
 * aliases 给结构抽取模型看；orgNames 是这家公司发消息时开头用的组织名（公司、实验室、团队），
 * 在它自己的主题页上读者知道说的是谁，可以省去；otherNames 是公司的其他称呼（官方账号名、子品牌）；
 * ownerOnly 表示只用于信源官方身份与主体名识别，不拼入结构抽取提示词（避免改变提示词哈希或膨胀 subjects 词表）。
 * 所有这些名字都用来认出说的是哪家公司，比如把事实的主体对到发布方。
 */
export const ENTITIES: Record<string, { name: string; displayTag: string | null; aliases: string[]; orgNames?: string[]; otherNames?: string[]; ownerOnly?: true }> = {
  "hitachi-energy": { name: "Hitachi Energy", displayTag: "Hitachi Energy", aliases: ["Hitachi Energy", "日立能源", "Hitachi ABB"], orgNames: ["Hitachi Energy", "日立能源"], otherNames: ["Hitachi Energy China", "日立能源（中国）"] },
  "siemens-energy": { name: "Siemens Energy", displayTag: "Siemens Energy", aliases: ["Siemens Energy", "西门子能源"], orgNames: ["Siemens Energy", "西门子能源"], otherNames: ["Siemens Energy Grid Technologies"] },
  "ge-vernova": { name: "GE Vernova", displayTag: "GE Vernova", aliases: ["GE Vernova", "通用电气", "Prolec GE"], orgNames: ["GE Vernova", "Prolec GE"], otherNames: ["GE Grid Solutions"] },
  abb: { name: "ABB", displayTag: "ABB", aliases: ["ABB", "日立ABB"], orgNames: ["ABB", "ABB Ltd"], otherNames: ["ABB Power Grids"] },
  tbea: { name: "特变电工", displayTag: "特变电工", aliases: ["特变电工", "TBEA", "新特能源"], orgNames: ["特变电工", "TBEA", "特变电工股份有限公司"], otherNames: ["特变电工衡阳变压器", "特变电工沈阳变压器", "新特能源"] },
  xd: { name: "中国西电", displayTag: "中国西电", aliases: ["中国西电", "西电", "XD", "XD Electric"], orgNames: ["中国西电", "中国西电集团", "XD Electric"], otherNames: ["西安西电", "西电西变"] },
  baobian: { name: "保变电气", displayTag: "保变电气", aliases: ["保变电气", "Baobian", "天威保变"], orgNames: ["保变电气", "保定天威保变电气股份有限公司"], otherNames: ["保变"] },
  "mingyang-electric": { name: "明阳电气", displayTag: "明阳电气", aliases: ["明阳电气", "广东明阳电气", "Mingyang Electric"], orgNames: ["明阳电气", "广东明阳电气股份有限公司"] },
  sieyuan: { name: "思源电气", displayTag: "思源电气", aliases: ["思源电气", "Sieyuan"], orgNames: ["思源电气", "思源电气股份有限公司"] },
  nari: { name: "国电南瑞", displayTag: "国电南瑞", aliases: ["国电南瑞", "南瑞", "NARI"], orgNames: ["国电南瑞", "南瑞集团", "NARI Technology"] },
  xuji: { name: "许继电气", displayTag: "许继电气", aliases: ["许继电气", "许继", "Xuji"], orgNames: ["许继电气", "许继集团"] },
  pinggao: { name: "平高电气", displayTag: "平高电气", aliases: ["平高电气", "平高", "Pinggao"], orgNames: ["平高电气", "平高集团"] },
  trench: { name: "Trench Group", displayTag: "Trench Group", aliases: ["Trench Group", "Trench"], orgNames: ["Trench Group", "Trench"] },
  mr: { name: "Maschinenfabrik Reinhausen", displayTag: "MR", aliases: ["Maschinenfabrik Reinhausen", "Reinhausen", "MR", "莱茵豪森"], orgNames: ["Maschinenfabrik Reinhausen", "MR", "Reinhausen"] },
  huaming: { name: "华明装备", displayTag: "华明装备", aliases: ["华明装备", "华明", "Huaming"], orgNames: ["华明装备", "上海华明电力设备制造有限公司"] },
  "hd-hyundai": { name: "HD Hyundai Electric", displayTag: "HD Hyundai Electric", aliases: ["HD Hyundai Electric", "Hyundai Electric", "现代电气"], orgNames: ["HD Hyundai Electric", "Hyundai Electric"] },
  "state-grid": { name: "国家电网", displayTag: "国家电网", aliases: ["国家电网", "国网", "State Grid"], orgNames: ["国家电网", "国家电网有限公司", "State Grid", "State Grid Corporation of China"], otherNames: ["国网能源研究院", "国网经研院"] },
  csg: { name: "南方电网", displayTag: "南方电网", aliases: ["南方电网", "China Southern Power Grid", "CSG"], orgNames: ["南方电网", "中国南方电网有限责任公司", "China Southern Power Grid"] },
  nextera: { name: "NextEra Energy", displayTag: "NextEra Energy", aliases: ["NextEra Energy", "NextEra", "Florida Power & Light", "FPL"], orgNames: ["NextEra Energy", "NextEra", "Florida Power & Light", "FPL"] },
  dominion: { name: "Dominion Energy", displayTag: "Dominion Energy", aliases: ["Dominion Energy", "Dominion"], orgNames: ["Dominion Energy", "Dominion"] },
};

/**
 * 身份词典：摘要和标题里出现的公司，必须在原文里也出现过，否则退回原标题、丢掉摘要（防止模型张冠李戴）。
 * 行业没有这个问题时可以留空数组。
 */
export const IDENTITY_LEXICON: ReadonlyArray<{ id: string; name: string; patterns: RegExp[] }> = [
  { id: "hitachi-energy", name: "Hitachi Energy", patterns: [/hitachi\s*energy|日立能源|hitachi\s*abb/i] },
  { id: "siemens-energy", name: "Siemens Energy", patterns: [/siemens\s*energy|西门子能源/i] },
  { id: "ge-vernova", name: "GE Vernova", patterns: [/ge\s*vernova|prolec\s*ge|ge\s*grid/i] },
  { id: "abb", name: "ABB", patterns: [/\babb\b/i] },
  { id: "tbea", name: "特变电工", patterns: [/特变电工|\btbea\b|新特能源/i] },
  { id: "xd", name: "中国西电", patterns: [/中国西电|西电西变|西安西电|\bxd\s*electric\b/i] },
  { id: "baobian", name: "保变电气", patterns: [/保变电气|天威保变|\bbaobian\b/i] },
  { id: "mingyang-electric", name: "明阳电气", patterns: [/明阳电气|mingyang\s*electric/i] },
  { id: "sieyuan", name: "思源电气", patterns: [/思源电气|\bsieyuan\b/i] },
  { id: "nari", name: "国电南瑞", patterns: [/国电南瑞|南瑞集团|\bnari\b/i] },
  { id: "xuji", name: "许继电气", patterns: [/许继电气|许继集团|\bxuji\b/i] },
  { id: "pinggao", name: "平高电气", patterns: [/平高电气|平高集团|\bpinggao\b/i] },
  { id: "trench", name: "Trench Group", patterns: [/trench\s*(?:group|gmbh|limited|ltd)?/i] },
  { id: "mr", name: "Maschinenfabrik Reinhausen", patterns: [/maschinenfabrik\s*reinhausen|reinhausen|莱茵豪森/i] },
  { id: "huaming", name: "华明装备", patterns: [/华明装备|上海华明|\bhuaming\b/i] },
  { id: "hd-hyundai", name: "HD Hyundai Electric", patterns: [/hd\s*hyundai\s*electric|hyundai\s*electric/i] },
  { id: "state-grid", name: "国家电网", patterns: [/国家电网|国网|state\s*grid/i] },
  { id: "csg", name: "南方电网", patterns: [/南方电网|china\s*southern\s*power/i] },
  { id: "nextera", name: "NextEra Energy", patterns: [/nextera|florida\s*power\s*&\s*light|\bfpl\b/i] },
  { id: "dominion", name: "Dominion Energy", patterns: [/dominion\s*energy|\bdominion\b/i] },
];

/** 这些域名上的文章，发布方就是对应的公司（托管平台如 GitHub、arXiv 不算）。 */
export const PUBLISHER_DOMAINS: ReadonlyArray<{ entityId: string; domains: readonly string[] }> = [
  { entityId: "hitachi-energy", domains: ["hitachienergy.com"] },
  { entityId: "siemens-energy", domains: ["siemens-energy.com"] },
  { entityId: "ge-vernova", domains: ["gevernova.com", "gogevernova.com"] },
  { entityId: "abb", domains: ["abb.com"] },
  { entityId: "tbea", domains: ["tbea.com"] },
  { entityId: "xd", domains: ["xd.com.cn"] },
  { entityId: "baobian", domains: ["baobian.com"] },
  { entityId: "sieyuan", domains: ["sieyuan.com"] },
  { entityId: "nari", domains: ["naritech.cn"] },
  { entityId: "xuji", domains: ["xuji.com.cn"] },
  { entityId: "pinggao", domains: ["pinggao.com"] },
  { entityId: "trench", domains: ["trench-group.com"] },
  { entityId: "mr", domains: ["reinhausen.com"] },
  { entityId: "huaming", domains: ["huaming.com"] },
  { entityId: "state-grid", domains: ["sgcc.com.cn", "www.sgcc.com.cn"] },
  { entityId: "csg", domains: ["csg.cn", "www.csg.cn"] },
  { entityId: "nextera", domains: ["nexteraenergy.com"] },
  { entityId: "dominion", domains: ["dominionenergy.com"] },
];

/** 原文里的这些写法也算提到了对应公司。 */
export const IDENTITY_CONTEXT_ALIASES: ReadonlyArray<{ entityId: string; pattern: RegExp }> = [
  { entityId: "ge-vernova", pattern: /\bGE\s+(?:Grid|Power)\b/i },
  { entityId: "xd", pattern: /\bXD\b/ },
];

/**
 * 行业事件聚簇词表（注入共享引擎 packages/backend/src/events/signature.ts）。
 * 保持零 @aihot/* 反向依赖（@aihot/contracts 依赖 @aihot/industry），换行业时仅改此处配置即可。
 */
export const GROUPING_PACK = {
  entities: [
    { id: "hitachi-energy", pattern: /hitachi\s*energy|日立能源|hitachi\s*abb/i },
    { id: "siemens-energy", pattern: /siemens\s*energy|西门子能源/i },
    { id: "ge-vernova", pattern: /ge\s*vernova|prolec\s*ge|ge\s*grid/i },
    { id: "abb", pattern: /\babb\b/i },
    { id: "tbea", pattern: /特变电工|\btbea\b|新特能源/i },
    { id: "xd", pattern: /中国西电|西电西变|西安西电|\bxd\s*electric\b/i },
    { id: "baobian", pattern: /保变电气|天威保变|\bbaobian\b/i },
    { id: "mingyang-electric", pattern: /明阳电气|mingyang\s*electric/i },
    { id: "sieyuan", pattern: /思源电气|\bsieyuan\b/i },
    { id: "nari", pattern: /国电南瑞|南瑞集团|\bnari\b/i },
    { id: "xuji", pattern: /许继电气|许继集团|\bxuji\b/i },
    { id: "pinggao", pattern: /平高电气|平高集团|\bpinggao\b/i },
    { id: "trench", pattern: /trench\s*(?:group|gmbh|limited|ltd)?/i },
    { id: "mr", pattern: /maschinenfabrik\s*reinhausen|reinhausen|莱茵豪森/i },
    { id: "huaming", pattern: /华明装备|上海华明|\bhuaming\b/i },
    { id: "hd-hyundai", pattern: /hd\s*hyundai\s*electric|hyundai\s*electric/i },
    { id: "state-grid", pattern: /国家电网|国网|state\s*grid/i },
    { id: "csg", pattern: /南方电网|china\s*southern\s*power/i },
    { id: "nextera", pattern: /nextera|florida\s*power\s*&\s*light|\bfpl\b/i },
    { id: "dominion", pattern: /dominion\s*energy|\bdominion\b/i },
    { id: "cigre", pattern: /\bcigre\b|国际大电网会议/i },
    { id: "epri", pattern: /\bepri\b|电力科学研究院/i },
    { id: "ieee", pattern: /\bieee\b/i },
    { id: "iec", pattern: /\biec\b/i },
    { id: "state-grid", pattern: /国家电网|国网|state\s*grid/i },
    { id: "csg", pattern: /南方电网|china\s*southern\s*power/i },
  ],
  productFamilies: [
    "scb\\d*",
    "sz\\d*",
    "osfps",
    "odfps",
    "hvdc",
    "statcom",
    "svg",
    "oltc",
    "gis",
    "gil",
  ],
  familyAliases: {
    oltc: "tap-changer",
    gis: "gas-insulated-switchgear",
  } as Readonly<Record<string, string>>,
  ambiguousBareFamilies: ["svg"],
  hostSurfaces: [] as readonly RegExp[],
  benchmarks: [] as ReadonlyArray<{ id: string; pattern: RegExp }>,
  researchOrgs: ["cigre", "epri", "ieee", "iec", "中国电科院", "国网电科院"],
  rollingUrlPrefixes: [] as readonly string[],
} as const satisfies {
  readonly entities: ReadonlyArray<{ readonly id: string; readonly pattern: RegExp }>;
  readonly productFamilies: readonly string[];
  readonly familyAliases?: Readonly<Record<string, string>>;
  readonly ambiguousBareFamilies?: readonly string[];
  readonly hostSurfaces: readonly RegExp[];
  readonly benchmarks: ReadonlyArray<{ readonly id: string; readonly pattern: RegExp }>;
  readonly researchOrgs: readonly string[];
  readonly rollingUrlPrefixes: readonly string[];
};
