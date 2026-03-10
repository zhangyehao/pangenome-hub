#!/bin/bash
# GitHub 登录并上传脚本

cd ~/pangenome-hub

echo "╔════════════════════════════════════════════╗"
echo "║   🚀 上传泛基因组网站到 GitHub             ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# 登录 GitHub
echo "🔐 请登录 GitHub..."
echo ""
gh auth login

echo ""
echo "✅ 登录成功！"
echo ""

# 创建并推送仓库
echo "📦 创建仓库并推送..."
gh repo create pangenome-hub --public --source=. --remote=origin --push

echo ""
echo "╔════════════════════════════════════════════╗"
echo "║   ✅ 上传完成！                            ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# 获取用户名
USERNAME=$(gh api user | jq -r '.login')

echo "🌐 访问你的仓库："
echo "   https://github.com/$USERNAME/pangenome-hub"
echo ""
echo "📄 查看项目状态："
echo "   cd ~/pangenome-hub && gh repo view"
echo ""
