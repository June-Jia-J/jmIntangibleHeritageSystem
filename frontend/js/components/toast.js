/**
 * Toast 提示 - 固定位置、圆角阴影、入场动画
 */
function showToast(message, type = 'info') {
  const existing = document.getElementById('toast-root');
  if (existing) existing.remove();

  const root = document.createElement('div');
  root.id = 'toast-root';
  root.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]';

  const isError = type === 'error';
  const bg = isError ? 'bg-red-600' : 'bg-slate-800';
  const el = document.createElement('div');
  el.className = `${bg} text-white px-5 py-3 rounded-xl text-sm font-medium`;
  el.style.boxShadow = 'var(--shadow-xl)';
  el.textContent = message;
  root.appendChild(el);
  document.body.appendChild(root);

  setTimeout(() => root.remove(), 3000);
}
