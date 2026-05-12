# ChatGPT Plus Tutorial Dashboard

Dashboard tĩnh (HTML/CSS/JS thuần) hiển thị hướng dẫn nhận **1 tháng ChatGPT Plus miễn phí** và cách hủy đăng ký trước khi hết hạn để tránh bị tính phí.

## Tính năng

- Giao diện dashboard với sidebar điều hướng (Trang chính, Lưu ý, Phần 1, Phần 2, FAQ).
- Trình bày 5 bước đăng ký + 2 bước hủy theo dạng timeline trực quan.
- **9 ảnh minh họa SVG** mô phỏng giao diện ChatGPT cho từng bước (đăng ký + hủy + email xác nhận).
- FAQ, in (Ctrl+P) thân thiện, responsive cho điện thoại.

## Cấu trúc

```
chatgpt-plus-dashboard/
├── index.html        # Bố cục dashboard
├── styles.css        # Style chính
├── script.js         # Điều hướng SPA, in, FAQ
├── images/           # 9 ảnh minh họa SVG
│   ├── step1.svg … step5.svg   (Phần 1 — 5 bước đăng ký)
│   └── step6.svg … step9.svg   (Phần 2 — hủy đăng ký + email xác nhận)
└── README.md
```

Toàn bộ ảnh minh họa được vẽ bằng SVG nội bộ (không phụ thuộc font hệ thống lạ, không có thông tin cá nhân, có thể chỉnh sửa trực tiếp).

## Chạy thử

Chỉ cần mở file `index.html` bằng trình duyệt là dùng được. Hoặc chạy một local server:

```bash
# Python
python3 -m http.server 8080
# rồi mở http://localhost:8080
```

## Deploy

Vì dashboard tĩnh, bạn có thể deploy ngay lên:

- **GitHub Pages**: push lên repo → Settings → Pages → chọn nhánh `main` / root.
- **Vercel / Netlify / Cloudflare Pages**: import repo và deploy với cấu hình mặc định (no build step).

## Lưu ý

- Dashboard chỉ là tài liệu hướng dẫn — không thu thập thông tin người dùng, không có backend.
- Hệ thống hình ảnh minh họa được mô tả qua prompt tiếng Anh, người dùng tự sinh ảnh khi cần.
