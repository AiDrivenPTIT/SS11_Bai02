import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

test('lặp hàng tuần với skipConflicts=true chỉ tạo các tuần còn trống', async () => {
  assert.equal((await app.book({date: '2099-08-10', title: 'Lịch chặn bỏ qua'})).status, 201);
  const response = await app.book({
    date: '2099-08-03',
    title: 'Chuỗi bỏ qua trùng',
    repeatWeekly: true,
    weeks: 3,
    skipConflicts: true,
  });
  assert.equal(response.status, 201);
  assert.equal(response.body.createdCount, 2);
  assert.deepEqual(response.body.dates, ['2099-08-03', '2099-08-17']);
});

test('số tuần lặp ngoài khoảng 2..12 bị từ chối với mã 400', async () => {
  const tooSmall = await app.book({date: '2099-09-01', repeatWeekly: true, weeks: 1});
  assert.equal(tooSmall.status, 400);
  const tooLarge = await app.book({date: '2099-09-01', repeatWeekly: true, weeks: 13});
  assert.equal(tooLarge.status, 400);
});

test('hủy theo chuỗi (scope=following) từ buổi thứ 2 chỉ hủy buổi 2 và 3', async () => {
  const created = await app.book({
    date: '2099-10-05',
    title: 'Chuỗi hủy sau',
    repeatWeekly: true,
    weeks: 3,
  });
  assert.equal(created.status, 201);
  const series = (await app.listBookings()).filter((item) => item.title === 'Chuỗi hủy sau');
  assert.equal(series.length, 3);

  const response = await app.api(`/api/bookings/${series[1].id}/cancel`, 'PATCH', {scope: 'following'});
  assert.equal(response.status, 200);
  assert.deepEqual(response.body.cancelledIds, [series[1].id, series[2].id]);

  const afterList = (await app.listBookings()).filter((item) => item.title === 'Chuỗi hủy sau');
  assert.equal(afterList[0].status, 'booked');
  assert.equal(afterList[1].status, 'cancelled');
  assert.equal(afterList[2].status, 'cancelled');
});

test('GET /api/rooms?date=... trả về đúng các khung giờ đã đặt trong ngày', async () => {
  assert.equal((await app.book({roomId: 1, date: '2099-11-01', startTime: '14:00', endTime: '15:00', title: 'Kiểm phòng'})).status, 201);
  const response = await app.api('/api/rooms?date=2099-11-01', 'GET');
  assert.equal(response.status, 200);
  const room1 = response.body.find((room) => room.id === 1);
  assert.ok(room1.bookedSlots.some((slot) => slot.startTime === '14:00' && slot.endTime === '15:00'));
});
