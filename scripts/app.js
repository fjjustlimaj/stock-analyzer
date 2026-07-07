/* scripts/app.js
   Entrada da aplicação — apenas inicializadores de UI e router (sem funcionalidades)
*/
import { initRouter } from './router.js';
import { setupUI } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
  setupUI();
  initRouter();
});
