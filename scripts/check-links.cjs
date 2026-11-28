/**
 * WallZhihu.blog - 站内链接与可达性自动化检查脚本 (兼容 Astro SSG dist)
 */

const fs = require('fs');
const path = require('path');

const targetDirName = fs.existsSync(path.join(__dirname, '../dist')) ? 'dist' : '.';
const rootDir = path.join(__dirname, '..', targetDirName);
let totalLinksChecked = 0;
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
console.log(`[Link Checker] 开始扫描 ${targetDirName}/ 目录下 ${htmlFiles.length} 个 HTML 页面...`);

htmlFiles.forEach((filePath) => {
  const relFilePath = path.relative(rootDir, filePath).replace(/\\/g, '/');
  const content = fs.readFileSync(filePath, 'utf-8');

  const regex = /(?:href|src)=["']([^"']+)["']/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    const rawLink = match[1].trim();

    if (
      rawLink.startsWith('http://') ||
      rawLink.startsWith('https://') ||
      rawLink.startsWith('#') ||
      rawLink.startsWith('javascript:') ||
      rawLink.startsWith('mailto:') ||
      rawLink.startsWith('tel:') ||
      rawLink.startsWith('data:')
    ) {
      continue;
    }

    totalLinksChecked++;

    const cleanLink = rawLink.split('?')[0].split('#')[0];
    if (!cleanLink) continue;

    let targetPath;
    if (cleanLink.startsWith('/')) {
      // 根绝对路径或目录路径
      let sub = cleanLink.slice(1);
      targetPath = path.join(rootDir, sub);
      if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
        targetPath = path.join(targetPath, 'index.html');
      } else if (!fs.existsSync(targetPath) && fs.existsSync(targetPath + '.html')) {
        targetPath = targetPath + '.html';
      }
    } else {
      // 相对路径
      const fileDir = path.dirname(filePath);
      targetPath = path.resolve(fileDir, cleanLink);
      if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
        targetPath = path.join(targetPath, 'index.html');
      }
    }

    if (!fs.existsSync(targetPath)) {
      errors.push(`[失效链接 404] 文件: ${relFilePath} -> 目标文件不存在: "${rawLink}" (解析路径: ${targetPath})`);
    }
  }
});

console.log(`[Link Checker] 共检查 ${totalLinksChecked} 个站内引用链接。`);

if (errors.length > 0) {
  console.error(`❌ 发现 ${errors.length} 个链接问题:`);
  errors.forEach(err => console.error('  - ' + err));
  process.exit(1);
} else {
  console.log('✓ PASS: 全站所有链接均本地可达且无死链！');
}
