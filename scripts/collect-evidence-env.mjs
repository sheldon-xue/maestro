#!/usr/bin/env node
// I0-09 · E2E:7 证据环境采集脚本（零依赖，仅 Node 内置模块）。
// 用法：
//   node scripts/collect-evidence-env.mjs                       # 输出到 stdout
//   node scripts/collect-evidence-env.mjs --out <file>          # 写入证据目录的 env.txt
// 采集 E2E:7 15 字段中可脚本化的部分（代码 Commit SHA / 构建版本 / OS / Runtime Node /
// Agent CLI 名称与版本 / 执行人与采集时间）；其余字段由执行人在 evidence.md 中人工填写。
// 不采集任何环境变量、Token、密钥或用户私有文件内容。
import { execFileSync } from "node:child_process";
import { accessSync, constants, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// 常见 Agent CLI 候选（仅做 PATH 存在性与 --version 探测，不代表已接入或能力 Supported）
const CLI_CANDIDATES = [
  "claude",
  "codex",
  "gemini",
  "qwen",
  "cursor-agent",
  "opencode",
  "aider",
  "copilot",
  "goose",
  "amp",
];

function tryRun(cmd, args, timeout = 5000) {
  try {
    const out = execFileSync(cmd, args, {
      cwd: repoRoot,
      timeout,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return out.trim();
  } catch {
    return null;
  }
}

function which(bin) {
  const paths = (process.env.PATH ?? "").split(path.delimiter).filter(Boolean);
  for (const dir of paths) {
    const full = path.join(dir, bin);
    try {
      accessSync(full, constants.X_OK);
      return full;
    } catch {
      // keep scanning PATH
    }
  }
  return null;
}

function readJson(file) {
  try {
    return JSON.parse(readFileSync(path.join(repoRoot, file), "utf8"));
  } catch {
    return null;
  }
}

function collect() {
  const now = new Date().toISOString();
  const commit = tryRun("git", ["rev-parse", "HEAD"]) ?? "UNKNOWN";
  const branch = tryRun("git", ["rev-parse", "--abbrev-ref", "HEAD"]) ?? "UNKNOWN";
  const dirty = tryRun("git", ["status", "--porcelain"]);
  const rootPkg = readJson("package.json") ?? {};
  const buildVersion =
    typeof rootPkg.version === "string" && rootPkg.version.length > 0
      ? rootPkg.version
      : "NOT_COLLECTED（未打包产物；root package.json 无 version 字段）";

  const lines = [];
  lines.push("# Maestro E2E:7 证据环境快照（scripts/collect-evidence-env.mjs 自动生成）");
  lines.push(`# 生成时间(UTC): ${now}`);
  lines.push("");
  lines.push("## 证据环境（自动采集，对应 E2E:7 的字段 2/3/4/5/8 及辅助信息）");
  lines.push(`代码 Commit SHA: ${commit}`);
  lines.push(`Git 分支: ${branch}`);
  lines.push(`工作区状态: ${dirty ? "DIRTY（存在未提交改动，SHA 不足以复现）" : "CLEAN"}`);
  lines.push(`构建版本: ${buildVersion}`);
  lines.push(`OS: ${os.type()} ${os.release()} (${os.platform()}/${os.arch()}) — ${os.version()}`);
  lines.push(`主机名: ${os.hostname()}`);
  lines.push(`Runtime Node: node ${process.version}（${process.execPath}）`);
  lines.push(`pnpm: ${tryRun("pnpm", ["--version"]) ?? "NOT_INSTALLED"}`);
  lines.push(`Rust: ${tryRun("rustc", ["--version"]) ?? "NOT_INSTALLED"}`);
  lines.push(`Cargo: ${tryRun("cargo", ["--version"]) ?? "NOT_INSTALLED"}`);
  lines.push(`执行人(系统账号): ${(() => {
    try {
      return os.userInfo().username;
    } catch {
      return "UNKNOWN";
    }
  })()}`);
  lines.push("");
  lines.push("## Agent CLI / Host 本机探测（PATH 扫描；仅登记存在性，不代表能力 Supported）");
  for (const name of CLI_CANDIDATES) {
    const full = which(name);
    if (!full) {
      lines.push(`${name}: NOT_FOUND`);
      continue;
    }
    const ver = tryRun(full, ["--version"], 3000) ?? "VERSION_UNKNOWN";
    lines.push(`${name}: FOUND ${full} | --version: ${ver.split("\n")[0]}`);
  }
  lines.push("");
  lines.push("## 待人工填写（脚本不采集；见 docs/evidence/README.md 与 _template/evidence.md）");
  lines.push("场景 ID、Runtime Node 角色/ID、Adapter/协议版本、前置数据、操作步骤、预期/实际结果、日志/事件、Artifact/截图或录屏、缺陷 ID");
  lines.push("");
  return lines.join("\n");
}

function main() {
  const argv = process.argv.slice(2);
  let outPath = null;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--out" && argv[i + 1]) {
      outPath = argv[i + 1];
      i += 1;
    }
  }
  const text = collect();
  if (outPath) {
    const abs = path.resolve(process.cwd(), outPath);
    mkdirSync(path.dirname(abs), { recursive: true });
    writeFileSync(abs, `${text}\n`, "utf8");
    console.log(`[collect-evidence-env] written: ${abs}`);
  } else {
    console.log(text);
  }
}

main();
