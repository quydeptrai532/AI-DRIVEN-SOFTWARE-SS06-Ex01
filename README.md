# Session 06 - Bài 01: Cùng một lời giao, trước và sau khi có quy ước (`app-b`)

Đây là repo của **`app-b`** (Lượt B), thực hiện cùng một câu lệnh như Lượt A (`app-a`) sau khi đã có `AGENTS.md` và ảnh thiết kế trong `docs/design/`.

## Tài liệu & bằng chứng nộp bài
- Quy ước dự án: [AGENTS.md](AGENTS.md)
- Thiết kế mẫu: [docs/design/rooms.png](docs/design/rooms.png), [docs/design/my-bookings.png](docs/design/my-bookings.png)
- Bảng so sánh chi tiết Lượt A vs Lượt B: [comparison.md](comparison.md)

## Ảnh đối chiếu Lượt A và Lượt B (đặt cạnh nhau)

### Màn "Phòng họp"
![So sánh màn Phòng họp giữa Lượt A và Lượt B](evidence/compare-rooms.png)

### Màn "Lịch của tôi"
![So sánh màn Lịch của tôi giữa Lượt A và Lượt B](evidence/compare-my-bookings.png)

### Ảnh kiểm thử bổ sung của Lượt B
- Xác nhận trước khi hủy trên thẻ: [evidence/turn-b/confirm-cancel.png](evidence/turn-b/confirm-cancel.png)
- Trạng thái `Đã hủy` sau tải lại trang và đặt lại khung giờ đã hủy: [evidence/turn-b/cancelled-and-rebooked.png](evidence/turn-b/cancelled-and-rebooked.png)

## Chạy dự án
```bash
npm install
npm run server
npm run dev
```
Mở `http://localhost:5190`.
