/**
 * 页头与导航 - 全站统一，现代官网级样式与交互
 */
const Header = {
  navItems: [
    { path: 'index.html', label: '首页' },
    { path: 'list.html', label: '非遗名录' },
    { path: 'about.html', label: '关于我们' }
  ],

  getCurrentPath() {
    const base = (window.location.pathname || '').split('/').pop() || 'index.html';
    return base;
  },

  render(siteName = '江门非遗文化网') {
    const current = this.getCurrentPath();
    const linkClass = (path) => {
      const isActive = current === path || (current === '' && path === 'index.html');
      return 'inline-block px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ' +
        (isActive
          ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-slate-50 active:scale-[0.98]');
    };

    const navLinks = this.navItems.map(
      ({ path, label }) => `<a href="${path}" class="${linkClass(path)}">${label}</a>`
    ).join('');

    const html = `
      <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]" style="box-shadow: var(--shadow-sm);">
        <div class="page-container">
          <div class="flex justify-between items-center h-16 md:h-[4.25rem]">
            <a href="index.html" class="text-xl font-bold text-[var(--color-text)] tracking-tight hover:text-[var(--color-primary)] transition-colors duration-200 active:opacity-90">${siteName}</a>
            <button id="nav-toggle" type="button" class="md:hidden p-2.5 rounded-xl text-[var(--color-text-secondary)] hover:bg-slate-100 hover:text-[var(--color-text)] transition-colors duration-200 active:scale-95" aria-label="菜单">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
            <nav id="nav-menu" class="hidden md:flex items-center gap-1">${navLinks}</nav>
          </div>
          <div id="nav-dropdown" class="hidden md:hidden pb-4 pt-1 border-t border-[var(--color-border)]">
            <div class="flex flex-col gap-0.5 pt-2">${this.navItems.map(({ path, label }) => `
              <a href="${path}" class="${linkClass(path)} block">${label}</a>
            `).join('')}</div>
          </div>
        </div>
      </header>
    `;

    const mount = document.getElementById('header-mount');
    if (mount) {
      mount.innerHTML = html;
      const toggle = document.getElementById('nav-toggle');
      const dropdown = document.getElementById('nav-dropdown');
      if (toggle && dropdown) {
        toggle.addEventListener('click', () => dropdown.classList.toggle('hidden'));
      }
    }
  }
};
