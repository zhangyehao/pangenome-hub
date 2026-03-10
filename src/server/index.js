/**
 * Web 服务器
 * 提供静态文件服务和 API 接口
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, '../../public');
const DATA_DIR = path.join(__dirname, '../../data');

// MIME 类型映射
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

/**
 * 读取数据文件
 */
function readDataFile(filename) {
  const filepath = path.join(DATA_DIR, filename);
  if (fs.existsSync(filepath)) {
    return JSON.parse(fs.readFileSync(filepath, 'utf-8'));
  }
  return [];
}

/**
 * 处理请求
 */
function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  
  console.log(`📥 ${req.method} ${pathname}`);
  
  // API 路由
  if (pathname.startsWith('/api/')) {
    handleAPI(req, res, pathname);
    return;
  }
  
  // 静态文件
  serveStatic(res, pathname);
}

/**
 * 处理 API 请求
 */
function handleAPI(req, res, pathname) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=300'); // 5 分钟缓存
  
  let data;
  
  switch (pathname) {
    case '/api/papers':
      data = readDataFile('papers.json');
      break;
    case '/api/tools':
      data = readDataFile('tools.json');
      break;
    case '/api/knowledge':
      data = readDataFile('knowledge.json');
      break;
    case '/api/metadata':
      data = readDataFile('metadata.json') || {};
      break;
    default:
      res.statusCode = 404;
      data = { error: 'Not found' };
  }
  
  res.end(JSON.stringify(data, null, 2));
}

/**
 * 提供静态文件
 */
function serveStatic(res, pathname) {
  // 默认首页
  if (pathname === '/') {
    pathname = '/index.html';
  }
  
  const filepath = path.join(PUBLIC_DIR, pathname);
  const ext = path.extname(filepath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  
  // 安全检查：防止目录遍历
  if (!filepath.startsWith(PUBLIC_DIR)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }
  
  fs.stat(filepath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.statusCode = 404;
      res.end('Not Found');
      return;
    }
    
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600'); // 1 小时缓存
    
    const stream = fs.createReadStream(filepath);
    stream.pipe(res);
    
    stream.on('error', () => {
      res.statusCode = 500;
      res.end('Internal Server Error');
    });
  });
}

/**
 * 启动服务器
 */
function startServer() {
  const server = http.createServer(handleRequest);
  
  server.listen(PORT, HOST, () => {
    console.log('');
    console.log('╔════════════════════════════════════════════╗');
    console.log('║   🌱 泛基因组知识枢纽                      ║');
    console.log('║   Pangenome Knowledge Hub                  ║');
    console.log('╚════════════════════════════════════════════╝');
    console.log('');
    console.log(`🚀 服务器运行中: http://${HOST}:${PORT}`);
    console.log('');
    console.log('📄 页面:');
    console.log(`   - 主页：http://localhost:${PORT}/`);
    console.log(`   - 论文：http://localhost:${PORT}/papers.html`);
    console.log('');
    console.log('🔌 API:');
    console.log(`   - GET /api/papers`);
    console.log(`   - GET /api/tools`);
    console.log(`   - GET /api/knowledge`);
    console.log(`   - GET /api/metadata`);
    console.log('');
    console.log('按 Ctrl+C 停止服务器');
    console.log('');
  });
  
  return server;
}

// 直接运行
if (require.main === module) {
  startServer();
}

module.exports = { startServer };
