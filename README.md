# Ảnh báo cáo HTKT

Công cụ chạy trên trình duyệt để làm ảnh báo cáo cho các hạng mục hạ tầng kỹ thuật
(giao thông, thoát nước mưa, cấp nước, thoát nước thải, chất thải rắn, cấp điện, viễn thông).

Bản đang chạy trên Claude: https://claude.ai/artifact/LCKnu5oaSY6p1UMDKXmwYS

## Đã có (hạng mục Giao thông)
- Nền bản đồ: ảnh JPG/PNG, PDF (pdf.js từ cdnjs), AutoCAD DWG/DXF (LibreDWG WASM, chọn layer, tự đặt tỉ lệ, chuyển mã TCVN3/VNI).
- Vẽ tuyến đường theo cấp đường: màu, viền, phát sáng, đổ bóng, vạch tim, bo cong, nét đứt; nhãn tên + lộ giới chạy dọc tuyến; mũi tên liên kết hai đầu; mũi tên hướng lưu thông.
- Lấy tim tuyến từ CAD (phím P): bấm vào nét tim đường trên nền DWG/DXF để thành tuyến, giữ nguyên cung tròn của polyline; Shift+bấm để nối đoạn. Tự nhận layer `HTKT_GT_Timduong` (hoặc chọn layer khác).
- Khu đất / kí hiệu: bãi đỗ xe, bến xe, trạm xăng, cầu, nút giao… kèm diện tích (tự tính khi có tỉ lệ).
- Bảng chú thích tự động, mũi tên Bắc, thước tỉ lệ, tiêu đề, vị trí mặt cắt.
- Mặt cắt ngang: vỉa hè, lòng đường, dải phân cách, dải cây xanh, làn xe đạp, làn đỗ xe; dim, CGĐĐ, CGXD, tim đường, cây xanh, trụ đèn, xe, độ dốc.
- Xuất PNG, lưu/mở dự án (.htkt.json), thống kê tuyến sao chép sang Word/Excel.

## Cấu trúc
- `index.html` — toàn bộ giao diện và logic (một file, không build).
- `lib/cad-import.js` — đọc DWG/DXF và vẽ ra canvas (layer, màu ACI, hatch, block, chữ TCVN3/VNI).
- `lib/libredwg-web.js`, `lib/libredwg-wasm.js`, `lib/libredwg-web.wasm` — @mlightcad/libredwg-web 0.9.8 (GPL-3.0), đã vá: bỏ qua entity lỗi, thêm `data-layer`, đổi đường dẫn import.

## Chạy thử trên máy
DWG cần chạy qua web server (mở file:// trực tiếp thì trình duyệt chặn module/WASM):

```bash
python3 -m http.server 8000
```
rồi mở http://localhost:8000

## Cập nhật bản trên Claude
Đăng lại các file `index.html` và `lib/*` lên artifact `9b726586-bea4-4415-89be-ac761d0da4b7` (cần khai báo capability `downloads`).
