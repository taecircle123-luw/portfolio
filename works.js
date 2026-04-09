// 读取 URL 中的 ?id= 参数，决定显示哪个作品面板
function getWorkId() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 0;
  return Math.max(0, Math.min(3, id)); // 限制在 0-3 范围
}

function showPanel(id) {
  // 隐藏所有面板
  document.querySelectorAll('.work-panel').forEach(p => p.classList.remove('active'));
  // 显示目标面板
  const target = document.querySelector(`.work-panel[data-panel="${id}"]`);
  if (target) target.classList.add('active');

  // 更新导航页签高亮
  document.querySelectorAll('.tab-link').forEach(a => {
    a.classList.toggle('active', parseInt(a.dataset.id) === id);
  });

  // 更新页面标题
  const titles = ['梦幻西游单人地宫', '作品二', '作品三', '作品四'];
  document.title = `${titles[id]} · 李诺雯`;

  // 滚动到顶部
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 页签点击：阻止默认跳转，改为 pushState + 切换面板，带动效
document.querySelectorAll('.tab-link').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const id = parseInt(a.dataset.id);
    history.pushState({ id }, '', `?id=${id}`);
    showPanel(id);
  });
});

// 浏览器前进/后退
window.addEventListener('popstate', (e) => {
  const id = e.state ? e.state.id : getWorkId();
  showPanel(id);
});

// 移动端菜单
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('workTabs');
menuBtn?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});

// 初始化
showPanel(getWorkId());
