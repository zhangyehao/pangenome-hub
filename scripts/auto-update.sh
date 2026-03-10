#!/bin/bash
# 泛基因组知识枢纽 - 自动更新脚本
# 每三天执行一次

cd ~/pangenome-hub

# 记录日志
echo "[$(date)] 开始更新..." >> logs/update.log

# 运行更新脚本
node scripts/update.js >> logs/update.log 2>&1

# 记录完成
echo "[$(date)] 更新完成" >> logs/update.log
