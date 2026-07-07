/* scripts/router.js
   Router simples baseado em hash. Carrega páginas estáticas de /pages.
   Arquitetura pensada para ser substituída por roteamento mais robusto futuramente.
*/

const routes = {
  '': '/pages/dashboard.html',
  '#/login': '/pages/login.html',
  '#/register': '/pages/register.html',
  '#/dashboard': '/pages/dashboard.html',
  '#/company': '/pages/company.html',
  '#/settings': '/pages/settings.html',
  '#/search': '/pages/search.html',
  '#/compare': '/pages/compare.html',
  '#/watchlist': '/pages/watchlist.html',
  '#/dividends': '/pages/dividends.html',
  '#/sec': '/pages/sec.html',
  '#/reports': '/pages/reports.html'
};

export function initRouter(){
  const root = document.getElementById('router-root');
  async function render(){
    const path = location.hash || '';
    const fragment = routes[path] || routes[''];
    try{
      const r = await fetch(fragment);
      const html = await r.text();
      root.innerHTML = html;
    }catch(err){
      root.innerHTML = `<div class="container"><h2>Erro ao carregar a página</h2><pre>${err}</pre></div>`;
    }
  }
  window.addEventListener('hashchange', render);
  render();
}
