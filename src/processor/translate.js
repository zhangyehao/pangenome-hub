/**
 * 数据处理模块
 * 负责翻译、格式化、存储数据
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');

/**
 * 确保数据目录存在
 */
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

/**
 * 读取数据文件
 */
function readDataFile(filename) {
  const filepath = path.join(DATA_DIR, filename);
  if (fs.existsSync(filepath)) {
    const content = fs.readFileSync(filepath, 'utf-8');
    return JSON.parse(content);
  }
  return null;
}

/**
 * 写入数据文件
 */
function writeDataFile(filename, data) {
  ensureDataDir();
  const filepath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`💾 已保存: ${filename}`);
}

/**
 * 翻译文本（调用翻译服务）
 * 简化版本：实际可接入翻译 API
 */
async function translateText(text, targetLang = 'zh-CN') {
  // 这里可以接入翻译 API
  // 目前返回原文 + 标记
  return text; // TODO: 接入翻译服务
}

/**
 * 处理论文条目
 */
function processPaper(result) {
  return {
    id: generateId(),
    title: result.title || '无标题',
    abstract: result.abstract || result.snippet || '',
    doi: extractDOI(result.url, result.text),
    url: result.url,
    source: result.source || 'Unknown',
    publishedDate: extractDate(result.text),
    translated: false,
    createdAt: Date.now()
  };
}

/**
 * 生成唯一 ID
 */
function generateId() {
  return 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * 提取 DOI
 */
function extractDOI(url, text) {
  const doiRegex = /\b10\.\d{4,9}\/[-._;()/:A-Z0-9]+\b/gi;
  const matches = (text || '').match(doiRegex);
  if (matches) return matches[0];
  
  // 从 URL 提取
  const urlMatch = url.match(/doi\.org\/(.+)/i);
  if (urlMatch) return urlMatch[1];
  
  return null;
}

/**
 * 提取日期
 */
function extractDate(text) {
  const dateRegex = /(\d{4}[-/]\d{1,2}[-/]\d{1,2})/g;
  const match = text.match(dateRegex);
  return match ? match[0] : null;
}

/**
 * 去重
 */
function deduplicate(items, key = 'url') {
  const seen = new Set();
  return items.filter(item => {
    const value = item[key];
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

/**
 * 保存处理后的数据
 */
function saveProcessedData(data) {
  ensureDataDir();
  
  // 读取现有数据
  const existingPapers = readDataFile('papers.json') || [];
  const existingTools = readDataFile('tools.json') || [];
  const existingKnowledge = readDataFile('knowledge.json') || [];
  
  // 合并并去重
  const newPapers = deduplicate([...existingPapers, ...(data.papers || [])], 'url');
  const newTools = deduplicate([...existingTools, ...(data.tools || [])], 'url');
  const newKnowledge = deduplicate([...existingKnowledge, ...(data.knowledge || [])], 'url');
  
  // 限制数量（保留最新的 100 条）
  const limit = 100;
  
  writeDataFile('papers.json', newPapers.slice(-limit));
  writeDataFile('tools.json', newTools.slice(-limit));
  writeDataFile('knowledge.json', newKnowledge.slice(-limit));
  
  // 保存元数据
  writeDataFile('metadata.json', {
    lastUpdate: Date.now(),
    paperCount: newPapers.length,
    toolCount: newTools.length,
    knowledgeCount: newKnowledge.length
  });
  
  return {
    papers: newPapers.length,
    tools: newTools.length,
    knowledge: newKnowledge.length
  };
}

module.exports = {
  readDataFile,
  writeDataFile,
  translateText,
  processPaper,
  saveProcessedData,
  deduplicate,
  extractDOI,
  DATA_DIR
};
