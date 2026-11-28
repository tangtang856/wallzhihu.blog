/**
 * WallZhihu.blog - 站内链接与相对路径合规性自动化检查脚本
 *
 * 检查标准：
 * 1. 严禁使用以 / 开头的根绝对路径（如 /css/style.css 或 /recommend/budget.html）；
 * 2. 检查所有相对路径链接在本地文件系统中是否存在（确保双击 file:// 完美运行）；
 * 3. 检查是否有 404 失效死链。
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
let totalLinksChecked = 0;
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
console.log(`[Link Checker] 开始扫描 ${htmlFiles.length} 个 HTML 页面...`);

htmlFiles.forEach((filePath) => {
  const relFilePath = path.relative(rootDir, filePath).replace(/\\/g, '/');
  const content = fs.readFileSync(filePath, 'utf-8');

  // 匹配所有 href="..." 和 src="..."
  const regex = /(?:href|src)=["']([^"']+)["']/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    const rawLink = match[1].trim();

    // 排除外部链接、锚点、javascript、mailto、tel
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

    // 1. 检查是否违规使用了以 / 开头的绝对路径
    if (rawLink.startsWith('/')) {
      errors.push(`[违规根绝对路径] 文件: ${relFilePath} -> 发现: "${rawLink}" (必须改为相对路径如 ../ 或 css/...)`);
      continue;
    }

    // 2. 检查本地相对目标文件是否存在
    const cleanLink = rawLink.split('?')[0].split('#')[0];
    if (!cleanLink) continue;

    const fileDir = path.dirname(filePath);
    const targetPath = path.resolve(fileDir, cleanLink);

    if (!fs.existsSync(targetPath)) {
      errors.push(`[失效链接 404] 文件: ${relFilePath} -> 目标文件不存在: "${rawLink}" (解析路径: ${targetPath})`);
    }
  }
});

console.log(`[Link Checker] 共检查 ${totalLinksChecked} 个站内相对引用链接。`);

if (errors.length > 0) {
  console.error(`❌ 发现 ${errors.length} 个链接问题:`);
  errors.forEach(err => console.error('  - ' + err));
  process.exit(1);
} else {
  console.log('✓ PASS: 全站所有链接均严格使用相对路径且本地文件全部可达！');
}
