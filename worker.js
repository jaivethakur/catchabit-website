/**
 * Cloudflare Worker entrypoint for catchabit.in static assets.
 * Enforces canonical bare host (non-www), no trailing slashes, and extensionless URLs with 301 redirects.
 */
function normalizePath(pathname) {
  let clean = pathname;
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  if (clean === '/index.html' || clean === '/index' || clean === '/home') {
    return '/';
  }
  if (clean.endsWith('.html') && clean !== '/404.html') {
    return clean.slice(0, -5) || '/';
  }
  return clean;
}

export default {
  async fetch(request, env) {
    if (request.method === 'GET' || request.method === 'HEAD') {
      const url = new URL(request.url);
      const normalized = normalizePath(url.pathname);

      if (url.hostname === 'www.catchabit.in') {
        return Response.redirect(`https://catchabit.in${normalized}${url.search}`, 301);
      }

      if (normalized !== url.pathname) {
        return Response.redirect(`${url.origin}${normalized}${url.search}`, 301);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
