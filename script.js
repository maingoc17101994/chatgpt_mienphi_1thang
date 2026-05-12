(function () {
  const navItems = document.querySelectorAll('.nav-item[data-target]');
  const pages = document.querySelectorAll('.page');
  const pageTitle = document.getElementById('pageTitle');
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');

  const titles = {
    overview: 'Tổng quan',
    notes: 'Lưu ý quan trọng',
    part1: 'Phần 1 — Nhận miễn phí 1 tháng',
    part2: 'Phần 2 — Hủy đăng ký',
    faq: 'Câu hỏi thường gặp'
  };

  function showPage(target) {
    pages.forEach((p) => p.classList.toggle('hidden', p.id !== target));
    navItems.forEach((n) => n.classList.toggle('active', n.dataset.target === target));
    if (titles[target]) pageTitle.textContent = titles[target];
    if (window.innerWidth <= 900) sidebar.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('[data-target]');
    if (!link) return;
    e.preventDefault();
    showPage(link.dataset.target);
    history.replaceState(null, '', '#' + link.dataset.target);
  });

  // Restore page from hash on load
  const initial = (location.hash || '').replace('#', '');
  if (initial && document.getElementById(initial)) {
    showPage(initial);
  }

  // Menu toggle (mobile)
  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));

  // Year + last update
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('lastUpdate').textContent = new Date().toLocaleDateString('vi-VN');

  // Print
  document.getElementById('printBtn').addEventListener('click', () => window.print());
})();
