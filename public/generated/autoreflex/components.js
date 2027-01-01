// Shared by the two standalone AutoReflex diagrams and their embedded versions.
const tooltip = document.getElementById('tooltip');
const hide = () => tooltip.classList.remove('visible');

function show(component, x, y) {
  tooltip.querySelector('.tt-title').textContent = component.dataset.tooltip;
  tooltip.querySelector('.tt-body').textContent = component.dataset.desc;
  tooltip.classList.add('visible');
  const width = tooltip.offsetWidth;
  const height = tooltip.offsetHeight;
  const left = x + 16 + width > innerWidth ? x - width - 10 : x + 16;
  const top = y + 16 + height > innerHeight ? y - height - 10 : y + 16;
  tooltip.style.left = Math.max(8, Math.min(left, innerWidth - width - 8)) + 'px';
  tooltip.style.top = Math.max(8, Math.min(top, innerHeight - height - 8)) + 'px';
}

document.querySelectorAll('.component[data-tooltip]').forEach(component => {
  component.setAttribute('tabindex', '0');
  component.setAttribute('role', 'img');
  component.setAttribute('aria-label', component.dataset.tooltip + '. ' + component.dataset.desc);
  component.addEventListener('pointerenter', e => show(component, e.clientX, e.clientY));
  component.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
  component.addEventListener('focus', () => {
    const box = component.getBoundingClientRect();
    show(component, box.left + box.width / 2, box.top + box.height / 2);
  });
  component.addEventListener('blur', hide);
});
document.addEventListener('pointerdown', e => {
  const component = e.target.closest('.component[data-tooltip]');
  if (component) show(component, e.clientX, e.clientY);
  else hide();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
