import { getPosts } from '#lib/utils/posts';

export const prerender = true;

export function GET() {
	const site = 'https://tudominio.com';
	const items = getPosts()
		.map(
			(post) => `<item>
  <title>${post.title}</title>
  <link>${site}/blog/${post.slug}</link>
  <description>${post.summary}</description>
  <pubDate>${new Date(post.date).toUTCString()}</pubDate>
</item>`
		)
		.join('');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0"><channel>
<title>Blog</title><link>${site}</link><description>Blog técnico</description>
${items}
</channel></rss>`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
