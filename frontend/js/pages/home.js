/**
 * 首页 - 概览、推荐非遗、最新动态（现代官网级卡片与留白）
 */
(function () {
  const RECOMMEND_COUNT = 6;
  const overviewEl = document.getElementById('home-overview');
  const recommendEl = document.getElementById('home-recommend');
  const newsEl = document.getElementById('home-news');

  async function init() {
    if (recommendEl) recommendEl.innerHTML = renderListSkeleton(3);
    if (newsEl) newsEl.innerHTML = renderNewsSkeleton(3);

    let siteName = '江门非遗文化网';
    try {
      const site = await getSiteConfig();
      if (site && site.siteName) siteName = site.siteName;
    } catch (_) {}

    Header.render(siteName);
    Footer.render(siteName, (await getSiteConfig())?.contact || '');

    try {
      const data = await getHeritageData();
      if (overviewEl && !overviewEl.innerHTML.trim()) {
        overviewEl.innerHTML = '<p class="mt-0 mb-0">江门非遗文化网致力于展示与传播江门市非物质文化遗产，涵盖传统技艺、传统音乐、传统舞蹈、传统建筑等类别。本站提供非遗名录浏览、项目详情与最新动态，欢迎了解与传承侨乡文化。</p>';
      }
      if (recommendEl) {
        const list = (data.list || []).slice(0, RECOMMEND_COUNT);
        recommendEl.innerHTML = list.length
          ? list.map(item => `
            <a href="detail.html?id=${item.id}" class="card block overflow-hidden">
              <div class="aspect-video bg-slate-100 overflow-hidden">
                <img src="${item.cover}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]" onerror="this.classList.add('img-placeholder');this.src='';this.alt='图片加载失败'">
              </div>
              <div class="p-5">
                <h3 class="font-semibold text-[var(--color-text)] line-clamp-1">${item.name}</h3>
                <p class="text-sm text-[var(--color-text-secondary)] mt-2 line-clamp-2 leading-relaxed">${item.summary}</p>
              </div>
            </a>
          `).join('')
          : '<p class="text-[var(--color-text-muted)]">暂无推荐项目</p>';
      }
      if (newsEl) {
        const news = data.news || [];
        newsEl.innerHTML = news.length
          ? news.map(n => `
            <a href="${n.link || '#'}" class="card block p-5 hover:border-[var(--color-primary)]/30">
              <h4 class="font-medium text-[var(--color-text)]">${n.title}</h4>
              <p class="text-xs text-[var(--color-text-muted)] mt-2">${n.date}</p>
              <p class="text-sm text-[var(--color-text-secondary)] mt-2 line-clamp-2 leading-relaxed">${n.summary}</p>
            </a>
          `).join('')
          : '<p class="text-[var(--color-text-muted)]">暂无动态</p>';
      }
    } catch (e) {
      if (typeof showToast === 'function') showToast('加载数据失败，请刷新重试', 'error');
      if (recommendEl) recommendEl.innerHTML = '<p class="text-[var(--color-text-muted)]">加载失败</p>';
      if (newsEl) newsEl.innerHTML = '<p class="text-[var(--color-text-muted)]">加载失败</p>';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
