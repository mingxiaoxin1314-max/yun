import { getCollection } from 'astro:content';

const SITE_URL = 'https://yunjichang.vip';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const posts = await getCollection('posts');
  posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  const itemsXml = posts
    .map((post) => {
      const link = `${SITE_URL}/posts/${post.id}/`;
      const pubDate = (post.data.updatedDate || post.data.pubDate).toUTCString();
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
    </item>`;
    })
    .join('\n');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>云机场 (yunjichang.vip) - 机场评测与技术专栏</title>
    <link>${SITE_URL}/</link>
    <description>专注于2026跨境专线网络质量评测、主流代理协议科普与全平台客户端实战教程。</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
