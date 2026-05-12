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
    prompts: 'Bộ prompt tạo ảnh minh họa',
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

  // Build prompts grid
  const prompts = [
    {
      step: 'Bước 1 — Phần 1',
      label: 'Hình 1',
      text: "A realistic photo of a modern smartphone or desktop computer screen displaying the clean official ChatGPT chat page. A user's mouse cursor is hovering over a prominent, inviting \"Free Trial Offer\" button or notification banner. Warm, contemporary domestic or office environment background bokeh."
    },
    {
      step: 'Bước 2 — Phần 1',
      label: 'Hình 2',
      text: "A realistic close-up of a smartphone screen showing a professional, clean-designed comparison chart of ChatGPT subscription plans: Free, Plus (with \"1 Month Free Trial\" highlighted), and Pro. A mouse cursor is about to click the \"Start Free Trial\" button on the Plus card. Clean UI design."
    },
    {
      step: 'Bước 3 — Phần 1',
      label: 'Hình 3',
      text: "A realistic close-up of a smartphone screen displaying the standard payment setup page within the ChatGPT interface. A mouse cursor is positioned over the \"Credit/Debit Card\" input fields. Clear Vietnamese text labels for the fields. Trustworthy and inviting UI feel."
    },
    {
      step: 'Bước 4 — Phần 1',
      label: 'Hình 4',
      text: "A photograph of a smartphone or desktop screen showing a successful registration confirmation page. A large green checkmark icon is prominently displayed at the top center. The Vietnamese text reads \"ĐĂNG KÝ THÀNH CÔNG!\" and \"Chào mừng đến với ChatGPT Plus!\". A primary blue button at the bottom says \"BẮT ĐẦU SỬ DỤNG\". Clean design."
    },
    {
      step: 'Bước 5 — Phần 1',
      label: 'Hình 5',
      text: "A photograph of a desktop screen showing the active ChatGPT Plus account dashboard. A prominent \"Plus User\" badge is visible next to the generic avatar. A mouse cursor is hovering over the \"Settings\" icon (a gear). Clean and professional look."
    },
    {
      step: 'Bước 1 — Phần 2',
      label: 'Hình 6',
      text: "A photograph of a desktop computer screen displaying the \"Billing Settings\" page within a ChatGPT account. The \"Subscription Plan\" section shows \"Plus Plan (Free Trial)\". A user's mouse cursor is positioned directly over the \"Cancel\" button for the Plus plan. Clean UI."
    },
    {
      step: 'Bước 2 — Phần 2',
      label: 'Hình 7',
      text: "A photograph of a desktop computer screen displaying a cancellation confirmation dialogue. A headline reads \"We're sorry to see you go\". Below it is a banner suggesting a \"Go Plan\" alternative with a \"Change to Go\" button. A mouse cursor is hovering over a distinct, bold red \"Decline and Cancel\" button next to the alternative plan banner. Trustworthy and professional."
    },
    {
      step: 'Hoàn thành — Phần 2',
      label: 'Hình 8 & 9',
      text: "A realistic close-up photograph of a smartphone screen showing a cancellation confirmation email from ChatGPT (generic sender name like \"ChatGPT\"). The email subject is clearly readable as \"ChatGPT - Your Plan Will Not Renew\". The clean design. Warm background bokeh."
    }
  ];

  const grid = document.getElementById('promptsGrid');
  if (grid) {
    grid.innerHTML = prompts.map((p, i) => `
      <div class="prompt-card">
        <span class="ph-label">${p.label}</span>
        <h4>${p.step}</h4>
        <blockquote>${p.text}</blockquote>
        <button class="copy-btn" data-index="${i}">📋 Sao chép prompt</button>
      </div>
    `).join('');

    grid.addEventListener('click', async (e) => {
      const btn = e.target.closest('.copy-btn');
      if (!btn) return;
      const idx = Number(btn.dataset.index);
      try {
        await navigator.clipboard.writeText(prompts[idx].text);
        btn.textContent = '✓ Đã sao chép';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = '📋 Sao chép prompt';
          btn.classList.remove('copied');
        }, 1800);
      } catch (err) {
        btn.textContent = '⚠ Không thể sao chép';
      }
    });
  }
})();
