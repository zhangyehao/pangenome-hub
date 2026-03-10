/**
 * 自动更新脚本
 * 每三天执行一次，更新泛基因组相关数据
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');
const METADATA_FILE = path.join(DATA_DIR, 'metadata.json');

/**
 * 检查是否需要更新
 */
function needsUpdate() {
  if (!fs.existsSync(METADATA_FILE)) {
    console.log('📝 首次运行，需要更新');
    return true;
  }
  
  const metadata = JSON.parse(fs.readFileSync(METADATA_FILE, 'utf-8'));
  const lastUpdate = metadata.lastUpdate || 0;
  const now = Date.now();
  const threeDays = 3 * 24 * 60 * 60 * 1000;
  
  if (now - lastUpdate > threeDays) {
    console.log('⏰ 距离上次更新已超过 3 天，需要更新');
    return true;
  }
  
  console.log('✅ 数据较新，无需更新');
  return false;
}

/**
 * 主更新函数
 * 通过 OpenClaw 的 web_search 工具执行搜索
 */
async function runUpdate() {
  console.log('');
  console.log('╔════════════════════════════════════════════╗');
  console.log('║   🔄 泛基因组数据更新                      ║');
  console.log('╚════════════════════════════════════════════╝');
  console.log('');
  
  const searchTopics = [
    { query: 'pangenome graph latest research 2025 2026', type: 'papers' },
    { query: 'pangenomics tools software 2025', type: 'tools' },
    { query: 'pangenome assembly methods review', type: 'knowledge' },
    { query: '人类泛基因组 最新研究', type: 'papers' },
    { query: 'plant pangenome analysis 2025', type: 'papers' },
    { query: 'microbial pangenomics tools', type: 'tools' },
    { query: 'pangenome reference genome', type: 'knowledge' },
    { query: 'pan-genome variant calling', type: 'knowledge' }
  ];
  
  console.log('🔍 搜索主题:');
  searchTopics.forEach((topic, i) => {
    console.log(`  ${i + 1}. [${topic.type}] ${topic.query}`);
  });
  console.log('');
  
  // 注意：实际搜索需要通过 OpenClaw 的 web_search 工具
  // 这里输出提示信息，实际执行需要主代理调用
  
  console.log('⚠️  注意：此脚本需要与 OpenClaw 主代理配合使用');
  console.log('   搜索功能通过 web_search 工具实现');
  console.log('');
  console.log('📋 使用方法:');
  console.log('   1. 主代理调用 web_search 搜索上述主题');
  console.log('   2. 处理搜索结果并提取 DOI、标题、摘要');
  console.log('   3. 保存到 data/*.json 文件');
  console.log('');
  
  // 更新元数据
  ensureDataDir();
  const metadata = fs.existsSync(METADATA_FILE) 
    ? JSON.parse(fs.readFileSync(METADATA_FILE, 'utf-8'))
    : {};
  
  metadata.lastUpdate = Date.now();
  metadata.lastUpdateBy = 'update-script';
  
  fs.writeFileSync(METADATA_FILE, JSON.stringify(metadata, null, 2), 'utf-8');
  console.log('✅ 元数据已更新');
  console.log('');
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// 运行
if (require.main === module) {
  runUpdate().catch(console.error);
}

module.exports = { runUpdate, needsUpdate };
