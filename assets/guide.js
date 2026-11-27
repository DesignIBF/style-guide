// iBuyFlowers Style Guide — shell behavior only.
// Runs on the guide pages only. The preview frames in previews/ are separate
// documents that load the theme CSS from css/, so nothing here touches theme styles.

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initActiveNav();
  initIframeAutoHeight();
});

function initMobileNav() {
  const toggle = document.querySelector('.sg-nav-toggle');
  const sidebar = document.querySelector('.sg-sidebar');
  if (!toggle || !sidebar) return;

  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('sg-open');
  });

  sidebar.querySelectorAll('.sg-nav-link').forEach((link) => {
    link.addEventListener('click', () => sidebar.classList.remove('sg-open'));
  });
}

function initActiveNav() {
  const links = document.querySelectorAll('.sg-nav-link');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (href && href.split('#')[0] === current) {
      link.classList.add('active');
    }
  });
}

// Preview iframes post their scrollHeight so we can size the frame to fit
// content exactly, with no internal scrollbars.
function initIframeAutoHeight() {
  window.addEventListener('message', (event) => {
    if (!event.data || event.data.type !== 'sg-resize') return;
    const frames = document.querySelectorAll('iframe.sg-preview');
    frames.forEach((frame) => {
      if (frame.contentWindow === event.source) {
        frame.style.height = `${event.data.height}px`;
      }
    });
  });
}
