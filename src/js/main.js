import { initDrawer } from './modules/drawer.js';
import { initForms } from './modules/form.js';
import { initReveal } from './modules/reveal.js';
import { initHeader } from './modules/header.js';
import { initEmblem } from './modules/emblem.js';
import { initPracticeNav } from './modules/practice.js';
import { initPrint } from './modules/print.js';
import { initContactArea } from './modules/contact.js';

function boot() {
  initHeader();
  initDrawer();
  initForms();
  initReveal();
  initEmblem();
  initPracticeNav();
  initPrint();
  initContactArea();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
