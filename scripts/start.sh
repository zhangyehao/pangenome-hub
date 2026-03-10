#!/bin/bash
# 泛基因组网站 - 启动/重启脚本

cd ~/pangenome-hub

# 检查并停止旧进程
pkill -f "node src/server/index.js" 2>/dev/null
sleep 1

# 启动新进程
nohup node src/server/index.js > logs/server.log 2>&1 &

# 等待启动
sleep 2

# 检查是否成功
if netstat -tlnp | grep -q 3000; then
    echo "✅ 服务器启动成功！"
    echo ""
    echo "🌐 访问地址："
    echo "   http://49.232.211.167:3000/"
    echo ""
    echo "📋 进程信息："
    ps aux | grep "node src/server" | grep -v grep
else
    echo "❌ 服务器启动失败，请检查日志："
    tail -20 logs/server.log
fi
