# ChatGPT Plus Tutorial Dashboard

Dashboard tĩnh (HTML/CSS/JS thuần) hiển thị hướng dẫn nhận **1 tháng ChatGPT Plus miễn phí** và cách hủy đăng ký trước khi hết hạn để tránh bị tính phí.

## Tính năng

- Giao diện dashboard với sidebar điều hướng (Trang chính, Lưu ý, Phần 1, Phần 2, Bộ prompt, FAQ).
- Trình bày 5 bước đăng ký + 2 bước hủy theo dạng timeline trực quan.
- Khối hình ảnh minh họa kèm prompt tiếng Anh để tự sinh ảnh bằng AI (DALL·E, Midjourney, Imagen…).
- Trang "Bộ prompt tạo ảnh" có nút **Sao chép prompt** sang clipboard.
- FAQ, in (Ctrl+P) thân thiện, responsive cho điện thoại.

## Cấu trúc

```
chatgpt-plus-dashboard/
├── index.html       # Bố cục dashboard
├── styles.css       # Style chính
├── script.js        # Điều hướng trang, FAQ, sao chép prompt
└── README.md
```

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
