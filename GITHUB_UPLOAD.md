# 泛基因组知识枢纽 - GitHub 上传指南

## ✅ 已完成

- [x] Git 仓库已初始化
- [x] 代码已提交 (commit)
- [x] .gitignore 已配置

## 📋 上传到 GitHub 的步骤

### 方法一：使用 GitHub CLI（推荐）

```bash
# 1. 安装 gh（如果还没安装完成）
sudo apt-get update
sudo apt-get install -y gh

# 2. 登录 GitHub
gh auth login

# 3. 创建新仓库
gh repo create pangenome-hub --public --source=/root/pangenome-hub --remote=origin --push

# 或者手动创建后推送：
# gh repo create pangenome-hub --public
# cd ~/pangenome-hub
# git remote add origin https://github.com/你的用户名/pangenome-hub.git
# git push -u origin main
```

### 方法二：使用 Git 命令

```bash
cd ~/pangenome-hub

# 1. 在 GitHub 上创建新仓库（手动）
# 访问：https://github.com/new
# 仓库名：pangenome-hub
# 选择：Public
# 不要勾选"Add a README"

# 2. 添加远程仓库并推送
git remote add origin https://github.com/你的用户名/pangenome-hub.git
git branch -M main
git push -u origin main
```

### 方法三：使用 Token（自动化）

```bash
cd ~/pangenome-hub

# 设置你的 GitHub Token
export GITHUB_TOKEN=你的_token

# 添加远程仓库（替换为你的用户名）
git remote add origin https://$GITHUB_TOKEN@github.com/你的用户名/pangenome-hub.git

# 推送
git push -u origin main
```

## 🔑 获取 GitHub Token

1. 访问：https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 勾选权限：`repo` (Full control of private repositories)
4. 生成并复制 token
5. 保存到安全位置

## 📊 项目信息

- **仓库名**: pangenome-hub
- **描述**: 泛基因组知识聚合网站 - Pangenome Knowledge Hub
- **可见性**: Public（公开）
- **主要语言**: JavaScript
- **许可证**: MIT

## 🌐 添加 README 徽章

上传后可以在 README 中添加：

```markdown
![GitHub stars](https://img.shields.io/github/stars/你的用户名/pangenome-hub)
![GitHub forks](https://img.shields.io/github/forks/pangenome-hub)
![GitHub issues](https://img.shields.io/github/issues/你的用户名/pangenome-hub)
```

## ✅ 检查清单

- [ ] 在 GitHub 创建仓库
- [ ] 推送代码
- [ ] 检查文件是否完整
- [ ] 添加仓库描述和话题标签
- [ ] 设置 GitHub Pages（可选）

## 🎨 设置 GitHub Pages（可选）

如果想让网站通过 GitHub Pages 访问：

1. 进入仓库 Settings → Pages
2. Source: Deploy from branch
3. Branch: main, folder: / (root)
4. 保存后访问：`https://你的用户名.github.io/pangenome-hub/`

---

**项目位置**: `/root/pangenome-hub/`
**Git 状态**: ✅ 已提交，等待推送
