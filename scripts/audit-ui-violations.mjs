#!/usr/bin/env node
// I1 静态违规审计脚本（零依赖，仅 Node 内置模块）。
//
// 依据：
// - 《Maestro 统一字段字典 v1.0》§2.2「原型 6 类违规逻辑禁用台账（全部 UNSUPPORTED）」
// - 《双端 Agent 自动认领执行规范 v1.1》§4 实现约束：UI-FW（antd 默认主题 / 禁 ConfigProvider 定制 /
//   禁全局样式覆盖 / 不新增 UI 依赖）、UI-INTERACT（禁浏览器原生 alert/confirm/prompt）
//
// 用法：
//   node scripts/audit-ui-violations.mjs            # 输出 Markdown 审计表（有命中时退出码 1）
//   node scripts/audit-ui-violations.mjs --json     # 输出 JSON（供后续脚本消费）
//   node scripts/audit-ui-violations.mjs --verbose  # 额外打印每条命中位置
//
// 扫描范围：apps/desktop/src 下生产源码（.ts/.tsx，排除 *.test.*）与 apps/desktop/package.json。
// 不扫描 docs/prototype/（原型是交互参考基线，其违规逻辑为「待清零的参考源」，不作为实现违规计）。
// 口径：本脚本只做**静态文本/逻辑审计**，不代表运行层能力；能力状态仍为 NOT_TESTED、PASS = 0。
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const desktopSrc = path.join(repoRoot, "apps", "desktop", "src");
const desktopPkg = path.join(repoRoot, "apps", "desktop", "package.json");

// ── 规则表 ────────────────────────────────────────────────────────────────
// group: V = 字段字典 §2.2 六类禁用逻辑；FW = UI-FW；IX = UI-INTERACT
const RULES = [
  {
    id: "V1-a",
    group: "V1",
    label: "CLI/Runtime 写回员工对象（a.cli / a.device / agents[].cli）",
    patterns: [
      /\bagents?\s*\[[^\]]*\]\s*\.\s*(cli|device|runtime)\s*=/,
      /\ba\s*\.\s*(cli|device)\s*=/,
      /\bemployee\s*\.\s*(cli|device|runtime)\s*=/,
      /\bdefault_team_id\b|\bdefaultTeamId\b/,
    ],
  },
  {
    id: "V1-b",
    group: "V1",
    label: "新建员工表单含「所属团队」单选",
    patterns: [/所属团队/],
  },
  {
    id: "V2-a",
    group: "V2",
    label: "前端生成 Session ID（maestro_session_* / createSession）",
    patterns: [/maestro_session/i, /\bsession_[a-z0-9]{4,}\b/i, /\b(createSession|generateSessionId|newSessionId)\s*\(/],
  },
  {
    id: "V2-b",
    group: "V2",
    label: "打开员工会话即写员工状态（agents[].status = '已启动'）",
    patterns: [/\bagents\s*\[[^\]]*\]\s*\.\s*status\s*=/, /status\s*=\s*["']已启动["']/, /已启动/],
  },
  {
    id: "V3",
    group: "V3",
    label: "「默认团队」/ Team 固定绑定 Workflow",
    patterns: [/默认团队/, /\bdefaultTeam\b/, /\bteamId\s*:\s*["']?workflow/i, /\bworkflow\s*\.\s*teamId\b/],
  },
  {
    id: "V4",
    group: "V4",
    label: "工作流节点写死执行人（Iris Chen/Noah Wang + CLI/Attempt、Claude Code/Codex CLI、Attempt #NN）",
    patterns: [
      /Iris Chen[^\n]{0,40}(Claude|Codex|Attempt)/,
      /Noah Wang[^\n]{0,40}(Claude|Codex|Attempt)/,
      /Claude Code|Codex CLI/,
      /Attempt\s*#\s*\d/,
    ],
  },
  {
    id: "V5",
    group: "V5",
    label: "普通聊天文本直接改正式业务状态（DECISION/done 直写）",
    patterns: [/type\s*:\s*["']DECISION["']/, /["']DECISION["'][^\n]{0,80}status\s*:\s*["']done["']/, /\bchatTextToStatus\b/],
  },
  {
    id: "V6",
    group: "V6",
    label: "静态 Toast / 演示事件冒充业务结果（unsupportedAction / addEvent('SUCCESS') / 静态通过率）",
    patterns: [/\bunsupportedAction\b/, /addEvent\s*\(\s*["'](SUCCESS|WARN)["']/, /已验证/, /通过率\s*[:：]\s*\d+(\.\d+)?\s*%/, /\bstaticToast\b/],
  },
  {
    id: "FW-1",
    group: "FW",
    label: "ConfigProvider 主题定制（UI-FW：仅 antd 5 默认亮色主题）",
    patterns: [/\bConfigProvider\b/],
  },
  {
    id: "FW-2",
    group: "FW",
    label: "全局样式覆盖（.css/.scss/.less 导入、:global、<style>）",
    patterns: [/from\s+["'][^"']+\.(css|scss|less)["']/, /import\s+["'][^"']+\.(css|scss|less)["']/, /:global\s*\(/, /<style[\s>]/],
  },
  {
    id: "IX-1",
    group: "IX",
    label: "浏览器原生 alert/confirm/prompt（UI-INTERACT 禁用）",
    patterns: [/(?:(?<![\w$.])|(?<=window\.)|(?<=globalThis\.))(alert|confirm|prompt)\s*\(/],
  },
];

// 依赖白名单 = 当前基线（不新增 UI 依赖即不得出现白名单外的直接依赖）
const ALLOWED_DEPS = new Set(["@tauri-apps/api", "antd", "react", "react-dom"]);
const ALLOWED_DEV_DEPS = new Set([
  "@tauri-apps/cli",
  "@types/react",
  "@types/react-dom",
  "@vitejs/plugin-react",
  "typescript",
  "vite",
  "vitest",
]);

// ── 扫描 ──────────────────────────────────────────────────────────────────
function collectSourceFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      out.push(...collectSourceFiles(full));
      continue;
    }
    if (!/\.(ts|tsx)$/.test(name)) continue;
    if (/\.test\.(ts|tsx)$/.test(name)) continue;
    out.push(full);
  }
  return out;
}

function scanFile(file) {
  const rel = path.relative(repoRoot, file);
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  const hits = [];
  for (const rule of RULES) {
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      for (const re of rule.patterns) {
        if (re.test(line)) {
          hits.push({ ruleId: rule.id, file: rel, line: i + 1, excerpt: line.trim().slice(0, 160) });
          break;
        }
      }
    }
  }
  return hits;
}

function scanDependencies() {
  const pkg = JSON.parse(readFileSync(desktopPkg, "utf8"));
  const findings = [];
  for (const [name] of Object.entries(pkg.dependencies ?? {})) {
    if (!ALLOWED_DEPS.has(name)) {
      findings.push({ ruleId: "FW-3", file: "apps/desktop/package.json", line: 0, excerpt: `未授权直接依赖：dependencies.${name}` });
    }
  }
  for (const [name] of Object.entries(pkg.devDependencies ?? {})) {
    if (!ALLOWED_DEV_DEPS.has(name)) {
      findings.push({ ruleId: "FW-3", file: "apps/desktop/package.json", line: 0, excerpt: `未授权直接依赖：devDependencies.${name}` });
    }
  }
  return findings;
}

function runAudit() {
  const files = collectSourceFiles(desktopSrc).sort();
  const hits = [...files.flatMap(scanFile), ...scanDependencies()];
  const rules = [
    ...RULES.map((r) => ({ id: r.id, group: r.group, label: r.label })),
    { id: "FW-3", group: "FW", label: "新增 UI 依赖（package.json 直接依赖白名单外）" },
  ];
  const rows = rules.map((r) => {
    const matched = hits.filter((h) => h.ruleId === r.id);
    return { ...r, hitCount: matched.length, hits: matched };
  });
  return { filesScanned: files.length, totalHits: hits.length, rows };
}

// ── 阳性对照（自检）────────────────────────────────────────────────────────
// 每个规则配一条「应命中」样例：全部命中才证明规则集非空转（防止规则写错导致 0 命中假清零）。
const SELF_TEST_FIXTURES = {
  "V1-a": "agents[who].cli = cli;",
  "V1-b": "<label>所属团队</label>",
  "V2-a": "const id = 'maestro_session_01';",
  "V2-b": "agents[who].status = '已启动';",
  V3: "配置可复用节点、依赖关系和默认团队",
  V4: "Iris Chen · Claude Code · Attempt #02",
  V5: "{type:'DECISION',status:'done'}",
  V6: "unsupportedAction('workflow-pause');",
  "FW-1": "<ConfigProvider theme={{ token: {} }}>",
  "FW-2": "import './global.css';",
  "IX-1": "window.confirm('确定删除？');",
};

function selfTest() {
  return RULES.map((rule) => {
    const fixture = SELF_TEST_FIXTURES[rule.id] ?? "";
    const matched = rule.patterns.some((re) => re.test(fixture));
    return { id: rule.id, matched, fixture };
  });
}

// ── 输出 ──────────────────────────────────────────────────────────────────
const args = new Set(process.argv.slice(2));
const result = runAudit();

if (args.has("--self-test")) {
  const checks = selfTest();
  const failed = checks.filter((c) => !c.matched);
  for (const c of checks) {
    process.stdout.write(`${c.matched ? "PASS" : "FAIL"} ${c.id} ← ${c.fixture}\n`);
  }
  process.stdout.write(`阳性对照：${checks.length - failed.length}/${checks.length} 命中\n`);
  process.exitCode = failed.length > 0 ? 1 : 0;
} else if (args.has("--json")) {
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
} else {
  const groupTitle = {
    V1: "§2.2-1 CLI/Runtime 写回员工 / 所属团队单选",
    V2: "§2.2-2 前端生成 Session / 打开即建会话",
    V3: "§2.2-3 默认团队绑定 Workflow",
    V4: "§2.2-4 节点写死执行人",
    V5: "§2.2-5 普通文本改业务状态",
    V6: "§2.2-6 静态 Toast 冒充业务结果",
    FW: "UI-FW",
    IX: "UI-INTERACT",
  };
  const lines = [];
  lines.push(`# I1 静态违规审计结果（apps/desktop/src，${result.filesScanned} 个生产源文件）`);
  lines.push("");
  lines.push("| 规则 | 依据 | 审计项 | 命中数 | 结论 |");
  lines.push("|-|-|-|-|-|");
  for (const row of result.rows) {
    lines.push(`| ${row.id} | ${groupTitle[row.group]} | ${row.label} | ${row.hitCount} | ${row.hitCount === 0 ? "CLEAR" : "FOUND"} |`);
  }
  lines.push("");
  lines.push(`合计命中：**${result.totalHits}**（0 = 静态审计清零；不代表运行层能力，能力状态仍 NOT_TESTED / PASS = 0）`);
  if (result.totalHits > 0) {
    lines.push("");
    lines.push("## 命中明细");
    for (const row of result.rows) {
      for (const h of row.hits) {
        lines.push(`- [${row.id}] ${h.file}:${h.line} — ${h.excerpt}`);
      }
    }
  }
  if (args.has("--verbose")) {
    lines.push("");
    lines.push("扫描文件清单：");
    for (const f of collectSourceFiles(desktopSrc).sort()) lines.push(`- ${path.relative(repoRoot, f)}`);
  }
  process.stdout.write(`${lines.join("\n")}\n`);
  process.exitCode = result.totalHits > 0 ? 1 : 0;
}
