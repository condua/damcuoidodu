import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCountdown, padTwo } from './countdown';
import { buildIcsContent } from './calendar';
import { validateRsvp, validateGuestbook } from './validation';

test('calculateCountdown returns exact days, hours, minutes, seconds before wedding', () => {
  const target = '2027-02-14T11:30:00+07:00';
  const targetMs = new Date(target).getTime();
  const nowMs = targetMs - (3 * 86400 + 4 * 3600 + 25 * 60 + 12) * 1000;

  const result = calculateCountdown(target, nowMs);
  assert.equal(result.isPast, false);
  assert.equal(result.days, 3);
  assert.equal(result.hours, 4);
  assert.equal(result.minutes, 25);
  assert.equal(result.seconds, 12);
});

test('calculateCountdown clamps to zero when target date has passed', () => {
  const target = '2026-01-01T10:00:00Z';
  const nowMs = new Date('2026-06-01T10:00:00Z').getTime();
  const result = calculateCountdown(target, nowMs);

  assert.equal(result.isPast, true);
  assert.equal(result.days, 0);
  assert.equal(result.hours, 0);
  assert.equal(result.minutes, 0);
  assert.equal(result.seconds, 0);
  assert.equal(padTwo(5), '05');
});

test('buildIcsContent produces valid VCALENDAR with escaped metadata', () => {
  const ics = buildIcsContent({
    title: 'Lễ Cưới Minh Anh & Hoàng Nam',
    description: 'Tiệc cưới thân mật, trân trọng đón tiếp.',
    location: 'Gem Center, Quận 1, TP.HCM',
    startIso: '2027-02-14T11:00:00+07:00',
    endIso: '2027-02-14T15:00:00+07:00',
  });

  assert.match(ics, /^BEGIN:VCALENDAR/);
  assert.match(ics, /BEGIN:VEVENT/);
  assert.match(ics, /SUMMARY:Lễ Cưới Minh Anh & Hoàng Nam/);
  assert.match(ics, /LOCATION:Gem Center\\, Quận 1\\, TP\.HCM/);
  assert.match(ics, /END:VCALENDAR$/);
});

test('validateRsvp rejects missing or invalid fields and accepts valid submissions', () => {
  const invalid = validateRsvp({
    fullName: 'A',
    contact: 'abc',
    attending: 'yes',
    guestCount: 0,
    side: 'groom',
    dietaryNote: '',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.guestCount);

  const valid = validateRsvp({
    fullName: 'Nguyễn Thảo Vy',
    contact: '0901234567',
    attending: 'yes',
    guestCount: 2,
    side: 'bride',
    dietaryNote: 'Không ăn hải sản',
    message: 'Chúc hai bạn trăm năm hạnh phúc!',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateGuestbook checks required author and message length', () => {
  const invalid = validateGuestbook({ author: '', relation: 'Bạn đại học', message: 'Ok' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.author);
  assert.ok(invalid.errors.message);

  const valid = validateGuestbook({
    author: 'Trần Quốc Bảo',
    relation: 'Đồng nghiệp',
    message: 'Chúc Minh Anh và Hoàng Nam luôn rạng rỡ và viên mãn!',
  });
  assert.equal(valid.valid, true);
});
