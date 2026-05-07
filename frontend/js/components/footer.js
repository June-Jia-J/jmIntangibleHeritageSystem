/**
 * 页脚 - 版权与联系方式，层次清晰
 */
const Footer = {
  render(siteName = '江门非遗文化网', contact = '') {
    const html = `
      <footer class="mt-auto bg-[var(--color-surface-alt)] border-t border-[var(--color-border)]">
        <div class="page-container py-10 md:py-12">
          <div class="text-center space-y-3">
            <p class="font-semibold text-[var(--color-text)] text-base">${siteName}</p>
            ${contact ? `<p class="text-sm text-[var(--color-text-secondary)] max-w-xl mx-auto leading-relaxed">${contact}</p>` : ''}
            <p class="text-xs text-[var(--color-text-muted)] pt-2">© ${new Date().getFullYear()} 江门非遗文化网 版权所有</p>
          </div>
        </div>
      </footer>
    `;
    const mount = document.getElementById('footer-mount');
    if (mount) mount.innerHTML = html;
  }
};
