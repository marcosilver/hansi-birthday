# Happy Birthday Hansi 🎂

Website chúc mừng sinh nhật dạng HTML/CSS/JavaScript, thiết kế 3D pastel tối, có:
- Bánh sinh nhật 3D bằng CSS và nến nhấp nháy.
- Pháo hoa canvas và bóng bay.
- Thư chúc mừng dành cho Hansi.
- Hộp quà có hiệu ứng mở.
- Nhạc nền giai điệu tổng hợp bằng Web Audio API (không cần file nhạc).
- Trang `qr.html` để tạo mã QR sau khi website được xuất bản.

## Chạy thử trên máy tính
1. Giải nén thư mục.
2. Mở `index.html` bằng Chrome hoặc Edge.
3. Nhấn **Bật nhạc** để phát giai điệu (trình duyệt cần thao tác bấm của người dùng).

## Xuất bản miễn phí bằng GitHub Pages
1. Đăng nhập hoặc tạo tài khoản tại https://github.com/
2. Tạo repository mới, ví dụ `hansi-birthday`.
3. Chọn Public, sau đó tạo repository.
4. Chọn **Add file → Upload files**, tải lên `index.html`, `style.css`, `script.js`, `qr.html`.
5. Nhấn **Commit changes**.
6. Mở **Settings → Pages**.
7. Ở **Build and deployment**, chọn **Deploy from a branch**.
8. Chọn branch `main`, folder `/(root)`, rồi nhấn **Save**.
9. Chờ GitHub Pages xuất bản. Địa chỉ thường có dạng:
   `https://TEN-TAI-KHOAN.github.io/hansi-birthday/`
10. Mở đường dẫn website trên điện thoại để kiểm tra.

## Tạo mã QR
1. Mở đường dẫn `https://TEN-TAI-KHOAN.github.io/hansi-birthday/qr.html`
2. Dán địa chỉ trang sinh nhật (đường dẫn kết thúc bằng `/hansi-birthday/`).
3. Nhấn **Tạo mã QR**.
4. Nhấn **Tải ảnh mã QR PNG** để lưu và gửi/in.

Thay `TEN-TAI-KHOAN` bằng tên tài khoản GitHub thực tế của bạn. Nếu repository có tên khác, sửa phần đường dẫn tương ứng.

## Lưu ý
- Nhạc được tạo trực tiếp bằng Web Audio API; trình duyệt không tự phát cho đến khi người xem bấm nút.
- Google Fonts và thư viện QR trên trang `qr.html` cần kết nối Internet.
- Không cần cài Node.js hay phần mềm lập trình để chạy website.
