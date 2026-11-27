// Loaded inside each preview iframe. Reports content height to the parent
// shell so the iframe can be sized with no internal scrollbar.
function sgReportHeight() {
  const height = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: 'sg-resize', height }, '*');
}

window.addEventListener('load', sgReportHeight);
window.addEventListener('resize', sgReportHeight);
if (window.ResizeObserver) {
  new ResizeObserver(sgReportHeight).observe(document.body);
}
setTimeout(sgReportHeight, 300);
