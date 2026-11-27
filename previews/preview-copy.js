// Loaded inside preview iframes. Copies a hex code to the clipboard when
// a [data-copy] button is clicked, with a brief "Copied" confirmation.
document.querySelectorAll('.p-copy-btn[data-copy]').forEach((btn) => {
  const label = btn.textContent;
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(() => {
      btn.textContent = 'Copied';
      btn.classList.add('p-copied');
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.textContent = label;
        btn.classList.remove('p-copied');
      }, 1200);
    });
  });
});
