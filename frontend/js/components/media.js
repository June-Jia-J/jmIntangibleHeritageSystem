/**
 * 多媒体组件 - 圆角、阴影、错误态与设计系统一致
 */
function renderImage(src, alt = '') {
  const img = document.createElement('img');
  img.loading = 'lazy';
  img.alt = alt;
  img.className = 'w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]';
  img.src = src;
  img.onerror = () => {
    img.classList.add('img-placeholder');
    img.classList.remove('hover:scale-[1.02]');
    img.src = '';
    img.alt = '图片加载失败';
    if (typeof showToast === 'function') showToast('图片加载失败', 'error');
  };
  return img;
}

function renderGallery(images, container) {
  if (!images || !images.length) return;
  const wrap = document.createElement('div');
  wrap.className = 'grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5';
  images.forEach(src => {
    const div = document.createElement('div');
    div.className = 'rounded-xl overflow-hidden bg-slate-100 aspect-video';
    div.style.boxShadow = 'var(--shadow-sm)';
    div.appendChild(renderImage(src, ''));
    wrap.appendChild(div);
  });
  container.appendChild(wrap);
}

function renderVideo(url, title, container) {
  const wrap = document.createElement('div');
  wrap.className = 'rounded-xl overflow-hidden bg-slate-900';
  wrap.style.boxShadow = 'var(--shadow-md)';
  const video = document.createElement('video');
  video.controls = true;
  video.className = 'w-full';
  video.src = url;
  if (title) {
    const p = document.createElement('p');
    p.className = 'text-sm text-slate-400 px-4 py-2';
    p.textContent = title;
    wrap.appendChild(p);
  }
  video.onerror = () => {
    if (typeof showToast === 'function') showToast('视频加载失败', 'error');
  };
  wrap.insertBefore(video, wrap.firstChild);
  container.appendChild(wrap);
}

function renderAudio(url, title, container) {
  const wrap = document.createElement('div');
  wrap.className = 'flex flex-wrap items-center gap-4 p-5 rounded-xl border border-[var(--color-border)] bg-white';
  wrap.style.boxShadow = 'var(--shadow-sm)';
  if (title) {
    const p = document.createElement('span');
    p.className = 'text-sm font-medium text-[var(--color-text)]';
    p.textContent = title;
    wrap.appendChild(p);
  }
  const audio = document.createElement('audio');
  audio.controls = true;
  audio.className = 'flex-1 min-w-0';
  audio.src = url;
  audio.onerror = () => {
    if (typeof showToast === 'function') showToast('音频加载失败', 'error');
  };
  wrap.appendChild(audio);
  container.appendChild(wrap);
}
