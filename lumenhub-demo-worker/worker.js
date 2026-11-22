export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/mobile') url.pathname = '/mobile.html';
    return env.ASSETS.fetch(new Request(url, request));
  }
};
