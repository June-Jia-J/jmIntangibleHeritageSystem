/**
 * 非遗名录 - 列表、分类筛选、关键词筛选、分页（现代卡片与按钮样式）
 */
(function () {
  const PAGE_SIZE = 12;
  const listEl = document.getElementById('list-container');
  const filterCategoryEl = document.getElementById('filter-category');
  const filterKeywordEl = document.getElementById('filter-keyword');
  const paginationEl = document.getElementById('list-pagination');

  let allList = [];
  let categories = [];
  let currentPage = 1;
  let currentCategory = '';
  let currentKeyword = '';

  function getFilteredList() {
    let list = allList.slice();
    if (currentCategory) list = list.filter(i => i.category === currentCategory);
    if (currentKeyword.trim()) {
      const k = currentKeyword.trim().toLowerCase();
      list = list.filter(i =>
        (i.name || '').toLowerCase().includes(k) ||
        (i.summary || '').toLowerCase().includes(k)
      );
    }
    return list;
  }

  function renderList() {
    const filtered = getFilteredList();
    const total = filtered.length;
    const start = (currentPage - 1) * PAGE_SIZE;
    const pageData = filtered.slice(start, start + PAGE_SIZE);

    if (!listEl) return;
    listEl.innerHTML = pageData.length
      ? pageData.map(item => `
        <a href="detail.html?id=${item.id}" class="card block overflow-hidden">
          <div class="aspect-video bg-slate-100 overflow-hidden">
            <img src="${item.cover}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]" onerror="this.classList.add('img-placeholder');this.src='';this.alt=''">
          </div>
          <div class="p-5">
            <span class="inline-block text-xs font-medium px-2.5 py-1 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)]">${item.category}</span>
            <h3 class="font-semibold text-[var(--color-text)] mt-3 line-clamp-1">${item.name}</h3>
            <p class="text-sm text-[var(--color-text-secondary)] mt-2 line-clamp-2 leading-relaxed">${item.summary}</p>
            <p class="text-xs text-[var(--color-text-muted)] mt-3">${item.batch} · ${item.updatedAt}</p>
          </div>
        </a>
      `).join('')
      : '<p class="col-span-full text-center text-[var(--color-text-muted)] py-16">暂无匹配项目</p>';

    if (paginationEl) {
      const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
      if (totalPages <= 1) {
        paginationEl.innerHTML = '';
      } else {
        paginationEl.innerHTML = `
          <div class="flex flex-wrap justify-center items-center gap-3">
            <button type="button" id="btn-prev" class="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed" ${currentPage <= 1 ? 'disabled' : ''}>上一页</button>
            <span class="text-sm text-[var(--color-text-secondary)]">第 ${currentPage} / ${totalPages} 页</span>
            <button type="button" id="btn-next" class="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed" ${currentPage >= totalPages ? 'disabled' : ''}>下一页</button>
          </div>
        `;
        const prev = document.getElementById('btn-prev');
        const next = document.getElementById('btn-next');
        if (prev) prev.addEventListener('click', () => { currentPage--; renderList(); });
        if (next) next.addEventListener('click', () => { currentPage++; renderList(); });
      }
    }
  }

  async function init() {
    if (listEl) listEl.innerHTML = renderListSkeleton(6);

    try {
      const site = await getSiteConfig();
      Header.render(site?.siteName || '江门非遗文化网');
      Footer.render(site?.siteName || '江门非遗文化网', site?.contact || '');
    } catch (_) {
      Header.render('江门非遗文化网');
      Footer.render('江门非遗文化网', '');
    }

    try {
      const data = await getHeritageData();
      allList = data.list || [];
      const catSet = new Set(allList.map(i => i.category).filter(Boolean));
      categories = ['', ...Array.from(catSet)];

      if (filterCategoryEl) {
        filterCategoryEl.innerHTML = '<option value="">全部分类</option>' +
          categories.filter(Boolean).map(c => `<option value="${c}">${c}</option>`).join('');
        filterCategoryEl.addEventListener('change', () => {
          currentCategory = filterCategoryEl.value;
          currentPage = 1;
          renderList();
        });
      }
      if (filterKeywordEl) {
        let timer;
        filterKeywordEl.addEventListener('input', () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            currentKeyword = filterKeywordEl.value;
            currentPage = 1;
            renderList();
          }, 200);
        });
      }

      renderList();
    } catch (e) {
      if (typeof showToast === 'function') showToast('加载数据失败，请刷新重试', 'error');
      if (listEl) listEl.innerHTML = '<p class="text-[var(--color-text-muted)] text-center py-16">加载失败</p>';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
