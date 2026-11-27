/**
 * Opens the browser print dialog for the A4 firm profile.
 */
export function initPrint() {
  for (const trigger of document.querySelectorAll('[data-print]')) {
    trigger.addEventListener('click', () => window.print());
  }
}
