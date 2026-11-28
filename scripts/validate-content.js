/**
 * WallZhihu.blog - 内容真实性与页面完整性验证脚本
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
let errors = [];

function getAllHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === '.git' || file === 'docs' || file === 'scripts') continue;
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllHtmlFiles(fullPath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const htmlFiles = getAllHtmlFiles(rootDir);
console.log(`[Content Validator] 正在核验 ${htmlFiles.length} 个页面的内容真实度与完整性...`);

htmlFiles.forEach((filePath) => {
  const relPath = path.relative(rootDir, filePath).replace(/\\/g, '/');
  const stat = fs.statSync(filePath);
  const content = fs.readFileSync(filePath, 'utf-8');

  // 1. 空白页面检查
  if (stat.size < 500) {
    errors.push(`[空白页面] 文件: ${relPath} 大小仅 ${stat.size} 字节，内容过短！`);
  }

  // 2. 评测页面规范检查
  if (relPath.startsWith('review/')) {
    if (!content.includes('核验日期') && !content.includes('最后核验日期')) {
      errors.push(`[缺失核验日期] 评测文件: ${relPath} 必须包含最后核验日期标注`);
    }
    if (!content.includes('数据来源')) {
      errors.push(`[缺失数据来源] 评测文件: ${relPath} 必须明确标注文中数据的来源属性`);
    }
    if (!content.includes('一句话核心结论') && !content.includes('一句话结论')) {
      errors.push(`[缺失核心结论] 评测文件: ${relPath} 缺少一句话核心结论`);
    }
  }
});

// 3. keyword-map.csv 检查
const keywordMapPath = path.join(rootDir, 'docs', 'keyword-map.csv');
if (!fs.existsSync(keywordMapPath)) {
  errors.push('[缺失 Keyword Map] docs/keyword-map.csv 文件不存在！');
}

if (errors.length > 0) {
  console.error(`\n❌ 内容完整性核验失败，发现 ${errors.length} 个问题:`);
  errors.forEach(e => console.error('  - ' + e));
  process.exit(1);
} else {
  console.log('✓ PASS: 全站页面内容完整度、核验日期与数据来源声明均达标！');
}
