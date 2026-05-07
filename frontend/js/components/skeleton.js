/**
 * 骨架屏 - 圆角与柔和动效
 */
function renderListSkeleton(count = 6) {
  const items = Array.from({ length: count }, () => `
    <div class="rounded-xl border border-[var(--color-border)] bg-white overflow-hidden animate-pulse" style="box-shadow: var(--shadow-sm);">
      <div class="h-48 bg-slate-100"></div>
      <div class="p-5 space-y-3">
        <div class="h-5 bg-slate-200 rounded-lg w-3/4"></div>
        <div class="h-4 bg-slate-200 rounded-lg w-full"></div>
        <div class="h-4 bg-slate-200 rounded-lg w-1/2"></div>
      </div>
    </div>
  `).join('');
  return `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">${items}</div>`;
}

function renderDetailSkeleton() {
  return `
    <div class="animate-pulse space-y-6 max-w-3xl mx-auto">
      <div class="h-9 bg-slate-200 rounded-xl w-3/4"></div>
      <div class="h-64 bg-slate-200 rounded-xl"></div>
      <div class="space-y-3">
        <div class="h-4 bg-slate-200 rounded-lg w-full"></div>
        <div class="h-4 bg-slate-200 rounded-lg w-full"></div>
        <div class="h-4 bg-slate-200 rounded-lg w-2/3"></div>
      </div>
    </div>
  `;
}

function renderNewsSkeleton(count = 3) {
  const items = Array.from({ length: count }, () => `
    <div class="flex gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-white">
      <div class="h-14 w-20 bg-slate-200 rounded-lg flex-shrink-0"></div>
      <div class="flex-1 space-y-2">
        <div class="h-4 bg-slate-200 rounded-lg w-full"></div>
        <div class="h-3 bg-slate-200 rounded-lg w-1/3"></div>
      </div>
    </div>
  `).join('');
  return `<div class="space-y-3">${items}</div>`;
}
