const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
    menuButton.textContent = open ? '☰' : '✕';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}

const dialog = document.getElementById('print-dialog');
const openPrint = document.getElementById('open-print');
const checkboxes = [...document.querySelectorAll('.check-list input[type="checkbox"]')];
const count = document.getElementById('selected-count');
const updateCount = () => {
  const n = checkboxes.filter(c => c.checked).length;
  count.textContent = `${n}項目を選択中`;
  document.getElementById('print-selected').disabled = n === 0;
};
openPrint.addEventListener('click', () => dialog.showModal());
document.getElementById('select-all').addEventListener('click', () => {
  checkboxes.forEach(c => c.checked = true); updateCount();
});
document.getElementById('select-none').addEventListener('click', () => {
  checkboxes.forEach(c => c.checked = false); updateCount();
});
checkboxes.forEach(c => c.addEventListener('change', updateCount));
document.getElementById('print-selected').addEventListener('click', () => {
  const chosen = new Set(checkboxes.filter(c => c.checked).map(c => c.value));
  document.querySelectorAll('main > .section').forEach(section => {
    section.dataset.printHidden = chosen.has(section.id) ? 'false' : 'true';
  });
  dialog.close();
  window.print();
});
window.addEventListener('afterprint', () => {
  document.querySelectorAll('main > .section').forEach(section => {
    delete section.dataset.printHidden;
  });
});
