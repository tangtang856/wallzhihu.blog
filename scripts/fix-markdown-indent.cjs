// scripts/fix-markdown-indent.cjs
const fs = require('fs');
const path = require('path');

function processMarkdownFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const delimiter = '---';
  const firstIndex = content.indexOf(delimiter);
  if (firstIndex === -1) return;
  const secondIndex = content.indexOf(delimiter, firstIndex + delimiter.length);
  if (secondIndex === -1) return;

  let frontmatter = content.substring(0, secondIndex + delimiter.length);
  let body = content.substring(secondIndex + delimiter.length);

  // Extract h1 or title from frontmatter
  const h1Match = frontmatter.match(/h1:\s*"([^"]+)"/) || frontmatter.match(/title:\s*"([^"]+)"/);
  const topicTitle = h1Match ? h1Match[1] : '科学上网与节点选型';

  // Fix "undefined" in frontmatter and body
  frontmatter = frontmatter.replace(/“undefined”/g, `“${topicTitle}”`).replace(/undefined/g, topicTitle);
  body = body.replace(/“undefined”/g, `“${topicTitle}”`).replace(/undefined/g, topicTitle);

  // 1. Remove duplicate FAQ section in markdown body (since ArticleLayout renders frontmatter faqs)
  body = body.replace(/<h2[^>]*>[四五]、常见(?:疑问|问题)[^<]*<\/h2>[\s\S]*?(?=<h2|$)/gi, '');

  // 2. Renumber sections if needed or clean heading tags
  // In guides: "五、相关实用工具与节点推荐" -> "四、相关实用工具与节点推荐"
  body = body.replace(/<h2>五、相关实用工具与节点推荐<\/h2>/g, '<h2>四、相关实用工具与节点推荐</h2>');
  // In blog: "六、下一步导航与推荐" -> "五、下一步导航与推荐"
  body = body.replace(/<h2>六、下一步导航与推荐<\/h2>/g, '<h2>五、下一步导航与推荐</h2>');

  // 3. Remove trailing unmatched </div>
  body = body.replace(/<\/div>\s*$/g, '');

  // 4. Split into lines and unindent every line so no line starts with 4+ spaces
  const lines = body.split('\n').map(line => {
    return line.trimStart();
  });

  const cleanedBody = '\n\n' + lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  fs.writeFileSync(filePath, frontmatter + cleanedBody, 'utf8');
}

// Process guides
const guidesDir = path.join(__dirname, '../src/content/guides');
const guideFiles = fs.readdirSync(guidesDir).filter(f => f.endsWith('.md'));
console.log(`Processing ${guideFiles.length} guides...`);
for (const f of guideFiles) {
  processMarkdownFile(path.join(guidesDir, f));
}

// Process blog
const blogDir = path.join(__dirname, '../src/content/blog');
const blogFiles = fs.readdirSync(blogDir).filter(f => f.endsWith('.md'));
console.log(`Processing ${blogFiles.length} blog posts...`);
for (const f of blogFiles) {
  processMarkdownFile(path.join(blogDir, f));
}

console.log('✓ All markdown files processed, undefined resolved, and unindented successfully!');
