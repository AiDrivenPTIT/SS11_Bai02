# Bài 9: Dọn máy chủ mà không đổi hành vi

## 1. Các hành vi API bộ test ban đầu (`tests/booking-basics.test.js`) chưa canh
1. Đặt lặp hàng tuần với `skipConflicts: true` (chỉ tạo các tuần còn trống, bỏ qua tuần bị trùng).
2. Kiểm tra số tuần lặp ngoài khoảng `2..12` (trả mã `400`).
3. Hủy theo chuỗi (`scope: 'following'`) từ một buổi giữa chuỗi (chỉ hủy buổi đó và các buổi sau, giữ nguyên các buổi trước).
4. `GET /api/rooms?date=YYYY-MM-DD` trả về danh sách phòng kèm `bookedSlots` đúng ngày.

## 2. Bổ sung test giữ hành vi trước khi tách tệp
- Đã thêm `tests/bookings-characterization.test.js` kiểm cả 4 hành vi trên.
- Chạy `npm test`: **`# tests 13, # pass 13, # fail 0`**. Commit riêng ở `ed1e196` trước khi tách tệp.

## 3. Tách `server/bookings.js` mà không đổi hành vi
- Tách `handleListBookings`, `handleCreateBooking`, `handleCancelBooking` (cùng `getCurrentLocalDateTime`, `isBookingNotStarted`) từ `server/index.js` sang `server/bookings.js`.
- Chạy lại `npm test`: **`# tests 13, # pass 13, # fail 0`**.
- Kiểm tra `git diff --stat -- tests`: **trống** (không sửa bất kỳ tệp test nào trong lúc tách).
