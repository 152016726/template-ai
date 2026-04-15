import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 获取 Git 信息
function getGitInfo() {
  try {
    const commit = execSync("git rev-parse --short HEAD").toString().trim();
    const branch = execSync("git rev-parse --abbrev-ref HEAD").toString().trim();
    return { commit, branch };
  } catch (error) {
    console.warn("⚠️  无法获取 Git 信息:", error.message);
    return { commit: "unknown", branch: "unknown" };
  }
}

const gitInfo = getGitInfo();

// 生成版本信息
const version = {
  version: process.env.BUILD_VERSION || `${gitInfo.commit}-${Date.now()}`,
  buildTime: new Date().toISOString(),
  gitCommit: process.env.GIT_COMMIT || gitInfo.commit,
  gitBranch: process.env.GIT_BRANCH || gitInfo.branch
};

// 写入 public 目录
const publicDir = path.resolve(__dirname, "../public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, "version.json"), JSON.stringify(version, null, 2));

console.log("✅ 版本信息已生成:");
console.log(`   版本号: ${version.version}`);
console.log(`   构建时间: ${version.buildTime}`);
console.log(`   Git Commit: ${version.gitCommit}`);
console.log(`   Git Branch: ${version.gitBranch}`);
