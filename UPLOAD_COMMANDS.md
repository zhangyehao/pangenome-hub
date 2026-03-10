# 🚀 GitHub 上传命令

## 在 VSCode 终端执行以下命令：

```bash
cd ~/pangenome-hub

# 1. 登录 GitHub（选择 Browser 方式）
gh auth login

# 2. 创建仓库并推送
gh repo create pangenome-hub --public --source=. --remote=origin --push
```

## 或者使用 Token 方式（无需交互）：

```bash
cd ~/pangenome-hub

# 设置你的 GitHub Token（替换为你的实际 token）
export GITHUB_TOKEN=你的_token_here

# 添加远程仓库（替换为你的 GitHub 用户名）
git remote add origin https://github.com/你的用户名/pangenome-hub.git

# 推送
git branch -M main
git push -u origin main
```

## 📋 登录步骤说明：

1. 执行 `gh auth login`
2. 按回车选择 `GitHub.com`
3. 按回车选择 `Login with a web browser`
4. 复制显示的授权码（如果需要）
5. 打开浏览器访问显示的 URL
6. 授权后回到终端，按回车继续
7. 执行 `gh repo create pangenome-hub --public --source=. --remote=origin --push`

## ✅ 完成后

访问你的仓库：
```
https://github.com/你的用户名/pangenome-hub
```
