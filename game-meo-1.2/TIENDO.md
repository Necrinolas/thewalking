# Tiến độ game mèo pixel

## Cấu trúc (mở index.html để chơi)
- index.html: khung trang, nạp các file theo đúng thứ tự
- style.css: giao diện, nút chữ thập và nút chéo, màn hình ngang
- cauhinh.js: thông số chung (kích thước bản đồ, tốc độ)
- bando.js: nền cỏ 12x12
- skin.js: dữ liệu skin (mèo đen vẽ bằng code, Teto dùng skins/teto.png)
- meo.js: nhân vật: di chuyển, animation, vẽ theo skin
- menu.js: khung menu chung (mở, đóng, chuyển mục)
- menu_skin.js: màn chọn skin
- dieukhien.js: phím WASD, nút cảm ứng kiểu Minecraft PE cũ
- main.js: canvas và vòng lặp

## Trạng thái
- [x] Nền cỏ, mèo 4 hướng x 3 frame, điều khiển, màn hình ngang
- [x] Tách code thành module
- [x] Menu chọn skin, khung chi tiết, nút Sử dụng skin
- [x] Skin Teto (cắt từ ảnh mẫu; frame 3 hướng phải lật từ hướng trái)
- [x] Đổi phím mũi tên sang WASD
- [x] Đi chéo khi giữ 2 hướng, tốc độ bằng đi thẳng, dùng frame lên/xuống
- [x] Nút cảm ứng kiểu Minecraft PE cũ (đi tới mới hiện 2 nút chéo)
- [ ] Chạy thử trên trình duyệt/điện thoại thật

## Ghi chú
- Dùng thẻ script thường (không dùng ES module) để mở trực tiếp từ file được.
- Thêm skin: bỏ ảnh PNG 3x4 vào skins/ và thêm một mục trong SKINS (skin.js).
- Skin đã chọn không được lưu: tải lại trang sẽ về mèo đen.
- Trên điện thoại, chéo xuống cần hai ngón (giữ nút xuống và nút trái/phải).
