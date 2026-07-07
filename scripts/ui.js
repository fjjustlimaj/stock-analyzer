/* scripts/ui.js
   Helpers de UI: theme toggle, pequenos utilitários DOM
*/

export function setupUI(){
  const saved = localStorage.getItem('theme') || 'light';
  document.body.classList.toggle('theme-dark', saved === 'dark');

  // theme toggle button (if present)
  const btn = document.getElementById('theme-toggle');
  if(btn) btn.addEventListener('click', toggleTheme);
}

export function toggleTheme(){
  const isDark = document.body.classList.toggle('theme-dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
