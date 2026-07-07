/* scripts/utils.js
   Utilitários genéricos (pequenos e sem dependências)
*/

export function formatNumber(n){ return new Intl.NumberFormat('en-US').format(n); }

export function debounce(fn, wait = 250){
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(()=>fn(...args), wait); };
}
