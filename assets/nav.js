// Single source of truth for the style guide's sidebar navigation.
// Rendered into #sg-sidebar-mount on every page so categories stay in sync.

const SG_NAV = [
  {
    title: 'Overview',
    links: [{ label: 'Introduction', href: 'index.html' }],
  },
  {
    title: 'Foundations',
    links: [
      { label: 'Colors', href: 'colors.html' },
      { label: 'Columns', href: 'columns.html' },
      { label: 'Typography', href: 'typography.html' },
    ],
  },
  {
    title: 'Elements',
    links: [
      { label: 'Buttons', href: 'buttons.html' },
      { label: 'Forms', href: 'forms.html' },
    ],
  },
  {
    title: 'Components',
    links: [
      { label: 'Cards', href: 'cards.html' },
      { label: 'Banners', href: 'banners.html' },
      { label: 'Header & Footer', href: 'header-footer.html' },
      { label: 'FAQ', href: 'faq.html' },
      { label: 'USPs', href: 'usps.html' },
      { label: 'Blog post', href: 'blog.html' },
      { label: 'Search results', href: 'search-results.html' },
      { label: 'System pages', href: 'system-pages.html' },
    ],
  },
];

function sgRenderNav() {
  const mount = document.getElementById('sg-sidebar-mount');
  if (!mount) return;

  const groupsHtml = SG_NAV.map((group) => {
    const linksHtml = group.links
      .map((link) => `<li><a class="sg-nav-link" href="${link.href}">${link.label}</a></li>`)
      .join('');
    return `
      <div class="sg-nav-group">
        <div class="sg-nav-title">${group.title}</div>
        <ul class="sg-nav-list">${linksHtml}</ul>
      </div>
    `;
  }).join('');

  mount.innerHTML = groupsHtml;
}

document.addEventListener('DOMContentLoaded', sgRenderNav);
