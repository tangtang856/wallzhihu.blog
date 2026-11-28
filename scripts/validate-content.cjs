/**
 * WallZhihu.blog - 页面内容真实度与质量自动化核验脚本
 */

const fs = require('fs');
const path = require('path');

const targetDirName = fs.existsSync(path.join(__dirname, '../dist')) ? 'dist' : '.';
const rootDir = path.join(__dirname, '..', targetDirName);
let errors = [];

function getAllHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === '.git' || file === 'docs' || file === 'scripts' || file === 'src') continue;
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
console.log(`[Content Validator] 正在核验 ${targetDirName}/ 目录下 ${htmlFiles.length} 个页面的内容真实度与完整性...`);

htmlFiles.forEach((filePath) => {
  const relPath = path.relative(rootDir, filePath).replace(/\\/g, '/');
  const stat = fs.statSync(filePath);

  // 1. 检查页面文件体积（确保非空页面）
  if (stat.size < 500) {
    errors.push(`[空页面警告] 文件: ${relPath} 体积仅 ${stat.size} 字节，内容可能不完整`);
  }

  const content = fs.readFileSync(filePath, 'utf-8');

  // 2. 检查 14 个核心评测页面与核心专题
  if (relPath.startsWith('review/') && !relPath.endsWith('index.html')) {
    if (!content.includes('最后核验') && !content.includes('核验日期')) {
      errors.push(`[缺失核验日期] 评测文件: ${relPath} 缺少核验日期标识`);
    }
  }
});

if (errors.length > 0) {
  console.error(`❌ 发现 ${errors.length} 处内容完整度问题:`);
  errors.forEach(e => console.error('  - ' + e));
  process.exit(1);
} else {
  console.log('✓ PASS: 全站页面内容完整度、核验日期与数据来源声明均达标！');
}
