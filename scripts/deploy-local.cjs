// scripts/deploy-local.cjs
const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  console.error('[Error] dist directory does not exist! Please run npm run build first.');
  process.exit(1);
}

// 1. Copy files recursively from dist to root
function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const entries = fs.readdirSync(src);
    for (const entry of entries) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log('[Deploy Local] Copying dist/ build output to repository root...');
const distEntries = fs.readdirSync(distDir);
for (const entry of distEntries) {
  const src = path.join(distDir, entry);
  const dest = path.join(rootDir, entry);
  copyRecursive(src, dest);
}

// Also ensure public/images is explicitly mirrored to root images
const publicImages = path.join(rootDir, 'public', 'images');
const rootImages = path.join(rootDir, 'images');
if (fs.existsSync(publicImages)) {
  copyRecursive(publicImages, rootImages);
}

// Ensure sitemap.xml exists as an alias for sitemap-index.xml for Bing / Google webmaster tools
if (fs.existsSync(path.join(rootDir, 'sitemap-index.xml'))) {
  fs.copyFileSync(path.join(rootDir, 'sitemap-index.xml'), path.join(rootDir, 'sitemap.xml'));
}
if (fs.existsSync(path.join(distDir, 'sitemap-index.xml'))) {
  fs.copyFileSync(path.join(distDir, 'sitemap-index.xml'), path.join(distDir, 'sitemap.xml'));
}

console.log('✓ Copied all files to repository root.');

// 2. Fix all root-absolute paths in HTML files to strictly relative paths
function getAllHtmlFiles(dir, list = []) {
  for (const f of fs.readdirSync(dir)) {
    if (['node_modules', '.git', 'docs', 'scripts', 'src', 'dist'].includes(f)) continue;
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      getAllHtmlFiles(p, list);
    } else if (f.endsWith('.html')) {
      list.push(p);
    }
  }
  return list;
}

const htmlFiles = getAllHtmlFiles(rootDir);
console.log(`[Deploy Local] Converting absolute paths to relative paths across ${htmlFiles.length} HTML files...`);

for (const filePath of htmlFiles) {
  const rel = path.relative(rootDir, filePath).replace(/\\/g, '/');
  const depth = rel.split('/').length - 1;
  const prefix = depth === 0 ? './' : '../'.repeat(depth);

  let content = fs.readFileSync(filePath, 'utf8');

  // Convert root paths to relative paths
  content = content.replace(/href="\/"/g, `href="${prefix}index.html"`);
  content = content.replace(/href="\/_astro\//g, `href="${prefix}_astro/`);
  content = content.replace(/src="\/_astro\//g, `src="${prefix}_astro/`);
  content = content.replace(/src="\/favicon\.svg"/g, `src="${prefix}favicon.svg"`);
  content = content.replace(/href="\/favicon\.svg"/g, `href="${prefix}favicon.svg"`);

  // Robust replacement for all /images/ references (src, url, etc.)
  content = content.replace(/\/images\//g, `${prefix}images/`);

  content = content.replace(/href="\/compare\/"/g, `href="${prefix}compare/index.html"`);
  content = content.replace(/href="\/compare"/g, `href="${prefix}compare/index.html"`);
  content = content.replace(/href="\/blog\/"/g, `href="${prefix}blog/index.html"`);
  content = content.replace(/href="\/guides\/"/g, `href="${prefix}guides/index.html"`);

  content = content.replace(/href="\/recommend\//g, `href="${prefix}recommend/`);
  content = content.replace(/href="\/ranking\//g, `href="${prefix}ranking/`);
  content = content.replace(/href="\/review\//g, `href="${prefix}review/`);
  content = content.replace(/href="\/guides\//g, `href="${prefix}guides/`);
  content = content.replace(/href="\/blog\//g, `href="${prefix}blog/`);

  content = content.replace(/href="\/about\.html"/g, `href="${prefix}about.html"`);
  content = content.replace(/href="\/contact\.html"/g, `href="${prefix}contact.html"`);
  content = content.replace(/href="\/editorial-policy\.html"/g, `href="${prefix}editorial-policy.html"`);
  content = content.replace(/href="\/privacy-policy\.html"/g, `href="${prefix}privacy-policy.html"`);
  content = content.replace(/href="\/disclaimer\.html"/g, `href="${prefix}disclaimer.html"`);
  content = content.replace(/href="\/404\.html"/g, `href="${prefix}404.html"`);
  content = content.replace(/href="\/sitemap-index\.xml"/g, `href="${prefix}sitemap-index.xml"`);

  fs.writeFileSync(filePath, content, 'utf8');
}

console.log(`✓ All ${htmlFiles.length} HTML files now have strictly relative paths and can be double-clicked directly via file://!`);
