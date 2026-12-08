/* =========================================================
   نقطه شروع برنامه
   ========================================================= */
import { mountHeader } from './components/header.js';
import { mountFooter } from './components/footer.js';
import { initRouter } from './router.js';
import { updateCartCount } from './components/cart.js';

function boot() {
  mountHeader();
  mountFooter();
  updateCartCount();
  initRouter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
