/**
 * 非遗详情 - 从 URL 取 id，展示图文与多媒体（现代排版与层次）
 */
(function () {
  const contentEl = document.getElementById('detail-content');
  const galleryEl = document.getElementById('detail-gallery');
  const videosEl = document.getElementById('detail-videos');
  const audiosEl = document.getElementById('detail-audios');

  function getQueryId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || '';
  }

  async function init() {
    if (contentEl) contentEl.innerHTML = renderDetailSkeleton();

    try {
      const site = await getSiteConfig();
      Header.render(site?.siteName || '江门非遗文化网');
      Footer.render(site?.siteName || '江门非遗文化网', site?.contact || '');
    } catch (_) {
      Header.render('江门非遗文化网');
      Footer.render('江门非遗文化网', '');
    }

    const id = getQueryId();
    if (!id) {
      if (typeof showToast === 'function') showToast('未找到该非遗项目', 'error');
      if (contentEl) contentEl.innerHTML = '<p class="text-[var(--color-text-muted)]">缺少项目 ID，<a href="list.html" class="text-[var(--color-primary)] font-medium hover:underline">返回名录</a></p>';
      setTimeout(() => { window.location.href = 'list.html'; }, 2000);
      return;
    }

    try {
      const data = await getHeritageData();
      const detail = (data.details || {})[id];
      if (!detail) {
        if (typeof showToast === 'function') showToast('未找到该非遗项目', 'error');
        if (contentEl) contentEl.innerHTML = '<p class="text-[var(--color-text-muted)]">未找到该项目，<a href="list.html" class="text-[var(--color-primary)] font-medium hover:underline">返回名录</a></p>';
        setTimeout(() => { window.location.href = 'list.html'; }, 2000);
        return;
      }

      contentEl.innerHTML = `
        <article class="max-w-3xl mx-auto">
          <div class="mb-4">
            <span class="inline-block text-xs font-medium px-2.5 py-1 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)]">${detail.category || ''}</span>
          </div>
          <h1 class="text-2xl md:text-3xl font-bold text-[var(--color-text)] tracking-tight leading-tight">${detail.name}</h1>
          <div class="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-[var(--color-text-muted)]">
            <span>${detail.batch || ''}</span>
            ${detail.updatedAt ? `<span>${detail.updatedAt}</span>` : ''}
          </div>
          ${detail.cover ? `
            <div class="mt-6 rounded-xl overflow-hidden bg-slate-100 aspect-video shadow-sm">
              <img src="${detail.cover}" alt="${detail.name}" loading="lazy" class="w-full h-full object-cover" onerror="this.classList.add('img-placeholder');this.src='';this.alt=''">
            </div>
          ` : ''}
          <div class="mt-6 space-y-2 text-sm text-[var(--color-text-secondary)]">
            ${detail.inheritors ? `<p><span class="text-[var(--color-text-muted)]">传承人：</span>${detail.inheritors}</p>` : ''}
            ${detail.protectionUnit ? `<p><span class="text-[var(--color-text-muted)]">保护单位：</span>${detail.protectionUnit}</p>` : ''}
          </div>
          <div class="mt-8 text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line">${(detail.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        </article>
      `;

      if (galleryEl && detail.images && detail.images.length) {
        galleryEl.innerHTML = '<h3 class="section-title">更多图片</h3>';
        renderGallery(detail.images, galleryEl);
      } else if (galleryEl) {
        galleryEl.innerHTML = '';
      }

      if (videosEl && detail.videos && detail.videos.length) {
        videosEl.innerHTML = '<h3 class="section-title">视频</h3>';
        detail.videos.forEach(v => renderVideo(v.url, v.title, videosEl));
      } else if (videosEl) {
        videosEl.innerHTML = '';
      }

      if (audiosEl && detail.audios && detail.audios.length) {
        audiosEl.innerHTML = '<h3 class="section-title">音频</h3>';
        detail.audios.forEach(a => renderAudio(a.url, a.title, audiosEl));
      } else if (audiosEl) {
        audiosEl.innerHTML = '';
      }
    } catch (e) {
      if (typeof showToast === 'function') showToast('加载数据失败，请刷新重试', 'error');
      if (contentEl) contentEl.innerHTML = '<p class="text-[var(--color-text-muted)]">加载失败，<a href="list.html" class="text-[var(--color-primary)] font-medium hover:underline">返回名录</a></p>';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
