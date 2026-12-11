// Serves the plain-text (.md) twin of a page to AI agents that ask for Accept: text/markdown.
// Humans and search engines get the normal HTML. Same content either way.
export const config = { matcher: ['/', '/answers', '/answers/:path*', '/work', '/work/:path*'] };
export default function middleware(request) {
  try {
    const accept = request.headers.get('accept') || '';
    if (!accept.includes('text/markdown')) return;
    const url = new URL(request.url);
    let p = url.pathname.replace(/\/+$/, '');
    if (p.endsWith('.md') || p.includes('.')) return;
    const target = p === '' ? '/index.md' : (p === '/answers' || p === '/work') ? p + '/index.md' : p + '.md';
    return new Response(null, { headers: { 'x-middleware-rewrite': new URL(target, request.url).toString() } });
  } catch (e) { return; }
}
