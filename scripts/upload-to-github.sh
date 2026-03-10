#!/bin/bash
# 自动上传到 GitHub 脚本

cd ~/pangenome-hub

echo "╔════════════════════════════════════════════╗"
echo "║   🚀 上传到 GitHub                         ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# 检查 gh 是否已安装
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI (gh) 未安装"
    echo ""
    echo "请先安装："
    echo "  sudo apt-get update && sudo apt-get install -y gh"
    echo ""
    echo "或者手动上传："
    echo "  1. 在 https://github.com/new 创建仓库 pangenome-hub"
    echo "  2. 执行："
    echo "     git remote add origin https://github.com/你的用户名/pangenome-hub.git"
    echo "     git push -u origin main"
    exit 1
fi

# 检查是否已登录
if ! gh auth status &> /dev/null; then
    echo "🔐 未登录 GitHub，开始登录..."
    gh auth login
fi

echo "✅ GitHub CLI 已就绪"
echo ""

# 检查是否已有远程仓库
if git remote get-url origin &> /dev/null; then
    echo "📍 已有远程仓库配置"
    git remote -v
else
    echo "🆕 创建新仓库..."
    gh repo create pangenome-hub --public --source=. --remote=origin --push
fi

echo ""
echo "🚀 推送到 GitHub..."
git push -u origin main

echo ""
echo "✅ 上传完成！"
echo ""
echo "🌐 访问你的仓库："
echo "   https://github.com/$(gh api user | jq -r '.login')/pangenome-hub"
echo ""
