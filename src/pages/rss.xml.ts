import { posts } from '../data';

export async function GET() {
  const items = posts.map(p => `    <item>
      <title>${p.title}</title>
      <link>https://fgnb9527.top${p.href}</link>
      <guid>https://fgnb9527.top${p.href}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${p.summary}</description>
    </item>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>fgnb</title>
  <link>https://fgnb9527.top</link>
  <description>独立创作者的工坊：作品集、AI实训笔记、干货教程、每周精选。</description>
  <language>zh-CN</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
