#!/bin/bash

# 部署脚本 - BI Platform Web
# 使用方法: ./deploy.sh [环境] [服务器地址]
# 示例: ./deploy.sh production user@server.com

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 配置
ENVIRONMENT=${1:-production}
SERVER=${2:-user@server.com}
REMOTE_PATH="/var/www/bi-platform-web"

echo -e "${BLUE}🚀 开始部署 BI Platform Web...${NC}"
echo -e "${BLUE}📍 环境: ${ENVIRONMENT}${NC}"
echo -e "${BLUE}🖥️  服务器: ${SERVER}${NC}"
echo ""

# 1. 设置环境变量
echo -e "${YELLOW}📋 设置环境变量...${NC}"
export GIT_COMMIT=$(git rev-parse --short HEAD)
export GIT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
export BUILD_VERSION="${GIT_COMMIT}-$(date +%s)"

echo -e "${GREEN}   版本: $BUILD_VERSION${NC}"
echo -e "${GREEN}   分支: $GIT_BRANCH${NC}"
echo -e "${GREEN}   提交: $GIT_COMMIT${NC}"
echo ""

# 2. 检查工作区状态
echo -e "${YELLOW}🔍 检查工作区状态...${NC}"
if [[ -n $(git status -s) ]]; then
    echo -e "${RED}⚠️  警告: 工作区有未提交的更改${NC}"
    read -p "是否继续部署? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${RED}❌ 部署已取消${NC}"
        exit 1
    fi
fi
echo ""

# 3. 安装依赖
echo -e "${YELLOW}📥 安装依赖...${NC}"
pnpm install
echo ""

# 4. 构建项目
echo -e "${YELLOW}🔨 构建项目...${NC}"
pnpm run build
echo ""

# 5. 显示版本信息
echo -e "${YELLOW}📋 版本信息:${NC}"
cat dist/version.json
echo ""

# 6. 备份旧版本
echo -e "${YELLOW}💾 备份旧版本...${NC}"
BACKUP_DIR="${REMOTE_PATH}.backup.$(date +%Y%m%d%H%M%S)"
ssh $SERVER "if [ -d $REMOTE_PATH ]; then cp -r $REMOTE_PATH $BACKUP_DIR; echo '备份已创建: $BACKUP_DIR'; else echo '无需备份（首次部署）'; fi"
echo ""

# 7. 上传新版本
echo -e "${YELLOW}📤 上传新版本...${NC}"
rsync -avz --delete --progress dist/ $SERVER:$REMOTE_PATH/
echo ""

# 8. 重载服务器
echo -e "${YELLOW}🔄 重载 Nginx...${NC}"
ssh $SERVER "nginx -t && nginx -s reload"
echo ""

# 9. 清理旧备份（保留最近3个）
echo -e "${YELLOW}🧹 清理旧备份...${NC}"
ssh $SERVER "ls -t ${REMOTE_PATH}.backup.* 2>/dev/null | tail -n +4 | xargs rm -rf 2>/dev/null || echo '无需清理'"
echo ""

# 10. 验证部署
echo -e "${YELLOW}✅ 验证部署...${NC}"
ssh $SERVER "cat $REMOTE_PATH/version.json"
echo ""

echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ 部署完成！${NC}"
echo -e "${GREEN}🌐 版本: $BUILD_VERSION${NC}"
echo -e "${GREEN}📅 时间: $(date '+%Y-%m-%d %H:%M:%S')${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
