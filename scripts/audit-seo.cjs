/**
 * WallZhihu.blog - Bing SEO 技术全站自动化审计脚本 (Astro dist 兼容版)
 */

const fs = require('fs');
const path = require('path');

const targetDirName = fs.existsSync(path.join(__dirname, '../dist')) ? 'dist' : '.';
const rootDir = path.join(__dirname, '..', targetDirName);
let errors = [];
let warnings = [];
const titlesMap = new Map();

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
console.log(`[SEO Audit] 开始自动化审计 ${targetDirName}/ 目录下 ${htmlFiles.length} 个 HTML 页面...`);

htmlFiles.forEach((filePath) => {
  const relPath = path.relative(rootDir, filePath).replace(/\\/g, '/');
  const content = fs.readFileSync(filePath, 'utf-8');

  // 1. 未替换变量检查（排除 JSON-LD 脚本标签内的双括号）
  const contentWithoutScripts = content.replace(/<script[\s\S]*?<\/script>/gi, '');
  if (contentWithoutScripts.includes('{{') || contentWithoutScripts.includes('}}')) {
    errors.push(`[未替换变量] 文件: ${relPath} 依然残留 {{ 或 }} 模板变量！`);
  }

  // 2. Title 检查
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[缺失 Title] 文件: ${relPath} 缺少 <title> 标签`);
  } else {
    const title = titleMatch[1].trim();
    if (titlesMap.has(title)) {
      errors.push(`[重复 Title] 文件: ${relPath} 与 ${titlesMap.get(title)} 使用了完全相同的 Title: "${title}"`);
    } else {
      titlesMap.set(title, relPath);
    }
    if (title.length < 10) {
      warnings.push(`[Title 过短] 文件: ${relPath} Title 长度仅 ${title.length} 字符`);
    }
  }

  // 3. Meta Description 检查
  const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`[缺失 Description] 文件: ${relPath} 缺少 meta description`);
  }

  // 4. H1 标签唯一性检查
  const h1Matches = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
  if (!h1Matches || h1Matches.length === 0) {
    errors.push(`[缺失 H1] 文件: ${relPath} 页面没有找到 <h1> 标签`);
  } else if (h1Matches.length > 1) {
    errors.push(`[多个 H1] 文件: ${relPath} 页面存在 ${h1Matches.length} 个 <h1> 标签，应保持唯一`);
  }

  // 5. Canonical 标签检查
  if (relPath !== '404.html') {
    const canonicalMatch = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
    if (!canonicalMatch || !canonicalMatch[1].trim()) {
      errors.push(`[缺失 Canonical] 文件: ${relPath} 缺少 canonical 标签`);
    } else {
      const canonical = canonicalMatch[1].trim();
      if (!canonical.startsWith('https://wallzhihu.blog/')) {
        errors.push(`[错误 Canonical] 文件: ${relPath} canonical 必须使用正式域名 https://wallzhihu.blog/，当前为: "${canonical}"`);
      }
    }
  }

  // 6. Robots 标签检查
  const robotsMatch = content.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
  if (!robotsMatch) {
    warnings.push(`[缺少 Robots] 文件: ${relPath} 建议显式声明 meta robots`);
  } else {
    const robots = robotsMatch[1].trim();
    if (relPath === '404.html' && !robots.includes('noindex')) {
      errors.push(`[404 未设置 noindex] 404 页面 robots 必须包含 noindex！当前为: "${robots}"`);
    }
  }
});

// 7. Sitemap 检查
const sitemapPath = fs.existsSync(path.join(rootDir, 'sitemap-index.xml'))
  ? path.join(rootDir, 'sitemap-index.xml')
  : path.join(rootDir, 'sitemap.xml');

if (!fs.existsSync(sitemapPath)) {
  errors.push('[Sitemap 缺失] 输出目录不存在 sitemap-index.xml 或 sitemap.xml');
} else {
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');
  if (sitemapContent.includes('404.html')) {
    errors.push('[Sitemap 错误] sitemap 中不得包含 404 页面！');
  }
  if (!sitemapContent.includes('https://wallzhihu.blog/')) {
    errors.push('[Sitemap 错误] sitemap 中缺少正式域名条目！');
  }
}

// 8. Robots.txt 检查
const robotsPath = path.join(rootDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('[robots.txt 缺失] 根目录不存在 robots.txt');
}

console.log('\n--- SEO 审计结果统计 ---');
console.log(`页面总数: ${htmlFiles.length}`);
console.log(`独立 Title 数量: ${titlesMap.size}`);
console.log(`警告数量: ${warnings.length}`);
warnings.forEach(w => console.warn('  ⚠️ ' + w));

if (errors.length > 0) {
  console.error(`\n❌ SEO 审计未通过，发现 ${errors.length} 个错误:`);
  errors.forEach(e => console.error('  - ' + e));
  process.exit(1);
} else {
  console.log('\n✓ PASS: 全站 Bing SEO 技术指标 100% 审计通过！');
}
