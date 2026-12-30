// geocreabr.* serve a pagina BR (/br) na raiz. Outros dominios: sem mudanca.
export async function onRequest(ctx) {
  const url = new URL(ctx.request.url);
  if (!url.hostname.startsWith('geocreabr.')) return ctx.next();
  const p = url.pathname;
  if (p.startsWith('/br/') || p === '/br' || p.startsWith('/politicas') || p.startsWith('/cdn-cgi') || p === '/favicon.ico' || p === '/robots.txt') {
    if (p === '/br' || p === '/br/') { url.pathname = '/'; return Response.redirect(url.toString(), 301); }
    return ctx.next();
  }
  url.pathname = '/br' + (p === '/' ? '/' : p);
  return ctx.env.ASSETS.fetch(new Request(url.toString(), ctx.request));
}
