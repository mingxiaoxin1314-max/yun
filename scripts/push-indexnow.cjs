const fs = require('fs');
const path = require('path');
const https = require('https');

const KEY = 'e47a9d82cb144f8ea03d6521bc89f712';
const HOST = 'yunjichang.vip';
const isDryRun = process.argv.includes('--dry-run');

function getUrlsFromSitemap() {
  const sitemapPath = path.resolve(__dirname, '../dist/sitemap-0.xml');
  if (!fs.existsSync(sitemapPath)) {
    throw new Error(`未找到 ${sitemapPath}，请先执行 npm run build 生成站点地图。`);
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const matches = [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)];
  return [...new Set(matches.map((m) => m[1]))];
}

const urlsToSubmit = getUrlsFromSitemap();
console.log(`[IndexNow] 从 sitemap-0.xml 自动提取到 ${urlsToSubmit.length} 个 URL：`);
urlsToSubmit.forEach((u) => console.log(`  - ${u}`));

if (isDryRun) {
  console.log('[IndexNow] --dry-run 模式：仅校验 URL 提取，不发送网络请求。');
  process.exit(0);
}

const postData = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList: urlsToSubmit
});

const options = {
  hostname: 'api.indexnow.org',
  port: 443,
  path: '/indexnow',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log(`[IndexNow] 正在向 IndexNow / Bing API 提交 ${urlsToSubmit.length} 个 URL...`);
const req = https.request(options, (res) => {
  console.log(`[IndexNow] 响应状态码: ${res.statusCode}`);
  res.on('data', (d) => process.stdout.write(d));
  res.on('end', () => {
    if (res.statusCode === 200 || res.statusCode === 202) {
      console.log('\n[IndexNow] ✅ URL 全量推送成功！Bing 爬虫已入队准备抓取。');
    } else {
      console.log(`\n[IndexNow] ⚠️ 响应码 ${res.statusCode} (请确认域名解析与 key 文件可公开访问)`);
    }
  });
});

req.on('error', (e) => {
  console.error('[IndexNow] ❌ 推送请求失败:', e.message);
});

req.write(postData);
req.end();
