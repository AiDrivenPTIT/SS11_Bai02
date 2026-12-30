# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | Liệt kê các hành vi của các đường API trong `server/index.js` mà `tests/booking-basics.test.js` chưa kiểm. | Liệt kê 4 hành vi: `skipConflicts`, số tuần `2..12`, hủy `scope: 'following'`, `GET /api/rooms?date=...` | Đối chiếu từng nhánh trong `server/index.js` |
| 2 | Viết `tests/bookings-characterization.test.js` kiểm 4 hành vi đó trước khi tách tệp. | Tạo `tests/bookings-characterization.test.js` gồm 4 ca | Chạy `npm test` đạt 13/13; commit riêng tệp test (`ed1e196`) |
| 3 | Tách phần xử lý `/api/bookings` từ `server/index.js` sang `server/bookings.js`, không sửa tệp test, không đổi hành vi. | Tạo `server/bookings.js` và rút gọn `server/index.js` | Chạy `npm test` đạt 13/13, kiểm `git diff --stat -- tests` trống; commit |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Trước khi làm | `npm test` | `tests 9, pass 9, fail 0` | Không có | `e545e5c` |
| Thêm test giữ hành vi | `npm test` | `tests 13, pass 13, fail 0` | Không có | `ed1e196` |
| Sau khi tách tệp | `npm test` | `tests 13, pass 13, fail 0` | Không có | Commit tách `server/bookings.js` |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| Kiểm tra trường hợp `skipConflicts: true` trước khi thêm test mới | Xanh (9/9) vì bộ test cũ chưa canh | Thêm test trong `tests/bookings-characterization.test.js` để khóa chặt hành vi trước khi refactor |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không có chỗ lệch; `git diff --stat -- tests` hoàn toàn trống và toàn bộ 13 test qua sau khi tách.
- Phát hiện bằng cách nào: Chạy `npm test`, kiểm `git status` và `git diff --stat -- tests`.
- Đã xử lý và kiểm lại ra sao: Giữ nguyên bản tách và commit.

## 5. Giải thích bằng lời của mình

- **Test nào canh quy tắc, nó gửi gì và mong gì?** `tests/bookings-characterization.test.js` gửi `POST /api/bookings` với `skipConflicts: true` (mong `201` và 2 ngày trống), `weeks: 1` và `weeks: 13` (mong `400`), `PATCH /api/bookings/:id/cancel` với `scope: 'following'` (mong chỉ hủy buổi 2 và 3), và `GET /api/rooms?date=2099-11-01` (mong trả đủ `bookedSlots`).
- **Bộ test còn chưa canh điều gì?** Chưa kiểm trường hợp body JSON bị lỗi cú pháp (syntax error) hoặc `GET /api/bookings?owner=...` khi có nhiều người đặt khác nhau.
