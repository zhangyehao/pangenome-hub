#!/bin/bash
# 开放 3000 端口防火墙脚本

echo "🔓 正在开放 3000 端口..."

# 检查 iptables
if command -v iptables &> /dev/null; then
    echo "添加 iptables 规则..."
    iptables -A INPUT -p tcp --dport 3000 -j ACCEPT 2>/dev/null && echo "✅ iptables 规则已添加"
fi

# 检查 ufw
if command -v ufw &> /dev/null; then
    echo "添加 ufw 规则..."
    ufw allow 3000/tcp 2>/dev/null && echo "✅ ufw 规则已添加"
fi

# 检查 firewalld
if command -v firewall-cmd &> /dev/null; then
    echo "添加 firewalld 规则..."
    firewall-cmd --permanent --add-port=3000/tcp 2>/dev/null && firewall-cmd --reload && echo "✅ firewalld 规则已添加"
fi

echo ""
echo "✅ 本地防火墙配置完成"
echo ""
echo "⚠️  重要：如果是云服务器（阿里云/腾讯云/AWS 等），还需要在控制台配置安全组！"
echo ""
echo "📋 访问地址："
echo "   http://49.232.211.167:3000"
echo ""
