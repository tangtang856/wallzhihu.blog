/**
 * WallZhihu.blog - 极速核心交互模块 (Pure Vanilla JS / 0 Dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. 移动端折叠导航菜单
  const menuToggle = document.querySelector('.menu-toggle');
  const navCenter = document.querySelector('.nav-center') || document.querySelector('.nav-menu');

  if (menuToggle && navCenter) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = navCenter.classList.toggle('is-active');
      menuToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      menuToggle.innerHTML = isExpanded ? '✕' : '☰';
    });

    // 点击菜单外部自动收起
    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !navCenter.contains(e.target) && navCenter.classList.contains('is-active')) {
        navCenter.classList.remove('is-active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '☰';
      }
    });
  }

  // 2. FAQ 折叠手风琴交互
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isHidden = answer.style.display === 'none';

      answer.style.display = isHidden ? 'block' : 'none';
      const arrow = btn.querySelector('.faq-icon');
      if (arrow) {
        arrow.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
      }
    });
  });

  // 3. 站内快速卡片实时过滤（搜索组件）
  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      const searchableCards = document.querySelectorAll('[data-searchable]');

      searchableCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        if (!query || text.includes(query)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
});
