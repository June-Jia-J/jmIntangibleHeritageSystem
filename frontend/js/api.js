/**
 * 数据加载 - 请求 JSON，统一错误处理
 */
async function getHeritageData() {
  const url = CONFIG.DATA_BASE + CONFIG.HERITAGE_JSON;
  const res = await fetch(url);
  if (!res.ok) throw new Error('加载非遗数据失败');
  return res.json();
}

async function getSiteConfig() {
  try {
    const url = CONFIG.DATA_BASE + CONFIG.SITE_JSON;
    const res = await fetch(url);
    if (!res.ok) return null;
    return res.json();
  } catch (_) {
    return null;
  }
}
