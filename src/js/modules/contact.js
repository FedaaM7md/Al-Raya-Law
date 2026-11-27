/**
 * Preselects the area of law when the consultation link carries ?area=slug.
 */
export function initContactArea() {
  const select = document.querySelector('[data-area-select]');
  if (!(select instanceof HTMLSelectElement)) return;

  const requested = new URLSearchParams(window.location.search).get('area');
  if (!requested) return;

  const option = [...select.options].find((item) => item.value === requested);
  if (option) select.value = option.value;
}
