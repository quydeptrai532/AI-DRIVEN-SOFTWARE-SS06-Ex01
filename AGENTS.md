# Quy ước dự án Đặt phòng họp

Tham chiếu giao diện mẫu tại `docs/design/rooms.png` và `docs/design/my-bookings.png`. Các quy ước dưới đây đều kiểm tra trực tiếp trên web:

1. **Màu thương hiệu `#b3121b`:** Dùng `#b3121b` làm màu chính cho tên ứng dụng ở thanh đầu trang (`Đặt phòng họp`), chữ và gạch chân mục điều hướng đang chọn, các nút hành động chính (`Đặt phòng`, `Đặt phòng này`), và viền/chữ nút `Hủy lịch`.
2. **Thanh điều hướng 3 màn độc lập:** Đầu trang hiển thị tên app và 3 tab điều hướng: `Đặt phòng` (giữ nguyên chức năng đặt phòng hiện có), `Phòng họp`, và `Lịch của tôi`. Bấm `Đặt phòng này` trên một thẻ phòng sẽ chuyển sang màn `Đặt phòng` với phòng đó được chọn sẵn.
3. **Danh sách trình bày bằng thẻ:** Cả màn `Phòng họp` và màn `Lịch của tôi` đều dùng lưới thẻ (`card`), không dùng `<table>`.
4. **Định dạng ngày và giờ:** Hiển thị ngày cho người dùng theo dạng `DD/MM/YYYY` (ví dụ `14/12/2026`), khung giờ theo dạng `HH:MM–HH:MM` dùng dấu en-dash `–` không khoảng trắng (ví dụ `09:00–10:00`). Dữ liệu gửi/lưu trong API và SQLite vẫn giữ định dạng `YYYY-MM-DD` (ví dụ `2026-12-14`).
5. **Thẻ trên màn `Phòng họp` (`docs/design/rooms.png`):** Có bộ chọn ngày xem lịch (mặc định hiển thị dạng `Ngày: 14/12/2026` hoặc ngày đang chọn). Mỗi thẻ phòng gồm: tên phòng, `Sức chứa: <N> người`, các khung giờ chưa hủy trong ngày đó dạng `09:00–10:00 đã đặt` (nếu trống cả ngày thì ghi `Còn trống cả ngày`), và nút `Đặt phòng này`.
6. **Thẻ trên màn `Lịch của tôi` (`docs/design/my-bookings.png`):** Mỗi thẻ gồm: tiêu đề cuộc họp, tên phòng, thời gian dạng `14/12/2026 · 09:00–10:00`, nhãn trạng thái (`Đã đặt` nền xanh lá nhạt hoặc `Đã hủy` nền xám nhạt), và nút `Hủy lịch` (chỉ hiện khi trạng thái là `Đã đặt`).
7. **Hủy lịch bằng đổi trạng thái, không xóa dòng:** Hủy lịch chỉ cập nhật trạng thái thành đã hủy trong SQLite (không dùng `DELETE` xóa bản ghi). Sau khi hủy và tải lại trang, lịch đó vẫn hiện trên `Lịch của tôi` với nhãn `Đã hủy`, đồng thời khung giờ đó trên màn `Phòng họp` trở về trống và có thể đặt lại.
8. **Xác nhận trước khi hủy lịch:** Bấm `Hủy lịch` không được hủy ngay; phải hỏi xác nhận trước trên giao diện (ví dụ hiện nút xác nhận hủy và nút giữ lại ngay trên thẻ), chỉ gọi API hủy sau khi người dùng xác nhận.
9. **Một người dùng duy nhất, không quản lý phòng:** Chỉ dùng người dùng cố định là `Nam`, không thêm ô nhập đổi người dùng hay màn đăng nhập; không thêm tính năng thêm, sửa, xóa phòng họp.
10. **Tiếng Việt và dữ liệu thật từ API:** Toàn bộ nhãn, nút và thông báo lỗi/trạng thái hiển thị bằng tiếng Việt; không chép dữ liệu giả từ ảnh mockup (như `"Ôn tập sprint"`) vào mã nguồn hoặc database — toàn bộ phòng và lịch lấy từ API SQLite.
