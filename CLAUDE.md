# Ghi chú cho Claude

- Người dùng là kỹ sư/quy hoạch viên Việt Nam; giao tiếp và giao diện bằng tiếng Việt.
- App là trang HTML thuần (không framework, không bước build). Giữ phong cách: dữ liệu trong mảng, render bằng chuỗi SVG, script bọc trong `{ }` ở cuối body.
- Toạ độ thế giới = pixel của ảnh nền; `S.scale` = mét / pixel. `U()` = cỡ chuẩn theo kích thước nền.
- Bản đang dùng là artifact claude.ai slug `9b726586-bea4-4415-89be-ac761d0da4b7` (owner-only, capability `downloads`). Sau khi sửa, đăng lại `index.html` và `lib/*` bằng publish_files.
- Trong artifact, tải file phải qua `claude.use("downloads")`; ngoài artifact thì dùng thẻ `<a download>`.
- Các hạng mục khác (thoát nước mưa, cấp nước, thoát nước thải, CTR, cấp điện, viễn thông) đang là "sắp có": chờ người dùng mô tả yêu cầu từng hạng mục.
- Kiểm thử: chạy `python3 -m http.server`, dùng Playwright mở trang, chụp màn hình; `tools/` chứa file DXF mẫu tạo bằng ezdxf.
- Tuyến đường có thể có `o.b` (bulge kiểu AutoCAD cho đoạn `pts[i]→pts[i+1]`, toạ độ màn hình, y hướng xuống). Mọi chỗ sửa `o.pts` của tuyến phải giữ `o.b` khớp (thêm/xóa đỉnh, đảo chiều, nối). Đường vẽ qua `pathD(pts,smooth,b)`.
- `S.cadv` giữ các nét của layer tim đường (pixel nền) để công cụ "Lấy tim tuyến"; không đưa vào undo, lưu riêng khóa localStorage `.cad`. Layer chuẩn của người dùng: `HTKT_GT_Timduong` (polyline có cung tròn).
