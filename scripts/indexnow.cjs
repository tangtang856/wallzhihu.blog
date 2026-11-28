/**
 * WallZhihu.blog - IndexNow 自动化提交工具 (Bing / IndexNow API)
 *
 * 功能：
 * 1. 验证本地 Key 文件是否存在与匹配；
 * 2. 支持单 URL 提交 (--url=...) 与批量更新 URL 提交；
 * 3. 支持 HTTP 响应日志与指数退避重试 (最多 3 次)；
 * 4. 遵守 IndexNow 规范，避免无差别全量重复滥用推送。
 *
 * 注意：
 * IndexNow 成功提交仅代表搜索引擎（Bing、Yandex等）已收到抓取信号并加入抓取调度队列，
 * 不代表网页已被立即抓取或收录展示。
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const CONFIG_PATH = path.join(__dirname, '..', 'indexnow.json');
if (!fs.existsSync(CONFIG_PATH)) {
  console.error('[IndexNow 错误] 未找到 indexnow.json 配置文件！');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));
const keyFilePath = path.join(__dirname, '..', `${config.key}.txt`);

// 1. 验证本地 key 文件
if (!fs.existsSync(keyFilePath)) {
  console.error(`[IndexNow 错误] 验证文件 ${config.key}.txt 不存在！请先创建 key 文件。`);
  process.exit(1);
}

const keyFileContent = fs.readFileSync(keyFilePath, 'utf-8').trim();
if (keyFileContent !== config.key) {
  console.error('[IndexNow 错误] key 文件的内容与 indexnow.json 中的 key 不一致！');
  process.exit(1);
}

console.log('✓ 本地 IndexNow Key 校验通过:', config.key);

// 2. 解析待提交 URL
const args = process.argv.slice(2);
let urlsToSubmit = [];

const urlArg = args.find(a => a.startsWith('--url='));
if (urlArg) {
  const singleUrl = urlArg.split('=')[1].trim();
  urlsToSubmit = [singleUrl];
  console.log(`[单 URL 模式] 准备提交: ${singleUrl}`);
} else {
  // 默认提交近期更新的核心页面列表（避免无差别全量提交）
  urlsToSubmit = [
    `https://${config.host}/`,
    `https://${config.host}/recommend/budget.html`,
    `https://${config.host}/recommend/premium.html`,
    `https://${config.host}/recommend/stable.html`,
    `https://${config.host}/recommend/ai.html`,
    `https://${config.host}/ranking/overall.html`,
    `https://${config.host}/ranking/value.html`,
    `https://${config.host}/compare/index.html`
  ];
  console.log(`[增量批量模式] 准备提交 ${urlsToSubmit.length} 个近期重点更新页面...`);
}

// 3. 构建 IndexNow Payload
const payload = JSON.stringify({
  host: config.host,
  key: config.key,
  keyLocation: config.keyLocation,
  urlList: urlsToSubmit
});

const endpoint = config.endpoint || 'https://api.indexnow.org/indexnow';

// 4. 发送 HTTP 请求并支持重试
function submitWithRetry(attempt = 1, maxAttempts = 3) {
  console.log(`正在向 ${endpoint} 发送请求 (第 ${attempt}/${maxAttempts} 次尝试)...`);

  const urlObj = new URL(endpoint);
  const options = {
    hostname: urlObj.hostname,
    port: 443,
    path: urlObj.pathname,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload),
      'User-Agent': 'WallZhihu-IndexNow-Client/1.0'
    }
  };

  const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
      console.log(`[HTTP 响应] 状态码: ${res.statusCode} ${res.statusMessage}`);

      if (res.statusCode === 200 || res.statusCode === 202) {
        console.log('🎉 IndexNow 提交成功！');
        console.log('📌 提示：IndexNow 成功仅代表 Bing 已将 URL 列入调度队列，收录进度请在 Bing Webmaster Tools 查看。');
      } else if (res.statusCode === 422) {
        console.error('[422 错误] URL 与 Host 域名不匹配，或 Key 格式错误。');
      } else if (res.statusCode === 403) {
        console.error('[403 错误] Key 验证失败，请确保 https://' + config.host + '/' + config.key + '.txt 能正常在公网访问。');
      } else {
        console.warn(`[响应内容]: ${body}`);
      }
    });
  });

  req.on('error', (err) => {
    console.error(`[网络错误]: ${err.message}`);
    if (attempt < maxAttempts) {
      const delayMs = attempt * 2000;
      console.log(`等待 ${delayMs / 1000} 秒后进行重试...`);
      setTimeout(() => submitWithRetry(attempt + 1, maxAttempts), delayMs);
    } else {
      console.error('❌ 已达到最大重试次数，提交失败。');
    }
  });

  req.write(payload);
  req.end();
}

submitWithRetry();
