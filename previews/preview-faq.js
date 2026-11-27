// Loaded inside preview iframes. Same behavior as the FAQ module on the site:
// click a question to open or close its answer.
document.querySelectorAll('.faq-item').forEach((item) => {
  const toggle = item.querySelector('.container.flex-row.between.a-i-center');
  item.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    item.classList.toggle('open');
    toggle.setAttribute('aria-expanded', item.classList.contains('open'));
    if (window.sgReportHeight) setTimeout(window.sgReportHeight, 350);
  });
});
