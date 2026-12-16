// Run with: node --test lib/holidayHours.test.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  HOLIDAY_STAGES,
  getHolidayMessage,
  getHolidayStage,
  getNextHolidayBoundary,
  isFooterHoursVisible,
} from './holidayHours.ts';

const stageAt = (iso) => getHolidayStage(new Date(iso))?.id ?? null;

for (const [iso, expected] of [
  // Before and after the window: nothing anywhere.
  ['2026-12-20T12:00:00-06:00', null],
  ['2026-12-20T23:59:59-06:00', null],
  ['2027-01-02T00:00:00-06:00', null],
  ['2027-01-05T09:00:00-06:00', null],
  // One timestamp inside every stage.
  ['2026-12-21T00:00:00-06:00', 'christmas-overview'],
  ['2026-12-22T15:00:00-06:00', 'christmas-overview'],
  ['2026-12-23T00:00:00-06:00', 'christmas-eve-tomorrow'],
  ['2026-12-23T16:30:00-06:00', 'christmas-eve-tomorrow'],
  ['2026-12-24T09:00:00-06:00', 'christmas-eve-today'],
  ['2026-12-24T12:59:59-06:00', 'christmas-eve-today'],
  ['2026-12-24T13:00:00-06:00', 'christmas-closed'],
  ['2026-12-25T10:00:00-06:00', 'christmas-closed'],
  ['2026-12-26T00:00:00-06:00', 'new-year-overview'],
  ['2026-12-29T23:59:59-06:00', 'new-year-overview'],
  ['2026-12-30T08:00:00-06:00', 'new-years-eve-tomorrow'],
  ['2026-12-31T12:59:59-06:00', 'new-years-eve-today'],
  ['2026-12-31T13:00:00-06:00', 'new-year-closed'],
  ['2027-01-01T23:59:59-06:00', 'new-year-closed'],
  // Same moment written in UTC: 24 Dec 12:59 Central is 18:59 UTC.
  ['2026-12-24T18:59:00Z', 'christmas-eve-today'],
  ['2026-12-24T19:00:00Z', 'christmas-closed'],
]) {
  test(`${iso} shows ${expected ?? 'nothing'}`, () => {
    assert.equal(stageAt(iso), expected);
  });
}

test('24 Dec 12:59 vs 13:00 Central swaps the Christmas Eve message', () => {
  assert.equal(
    getHolidayMessage(new Date('2026-12-24T12:59:00-06:00')),
    "Today we close at 1 PM for Christmas Eve, and we're closed tomorrow. Merry Christmas!",
  );
  assert.equal(
    getHolidayMessage(new Date('2026-12-24T13:00:00-06:00')),
    "We're closed for Christmas and back Saturday, December 26, at 7 AM. Merry Christmas!",
  );
});

test('2 Jan 00:00 Central and 20 Dec return null', () => {
  assert.equal(getHolidayMessage(new Date('2027-01-02T00:00:00-06:00')), null);
  assert.equal(getHolidayMessage(new Date('2026-12-20T09:00:00-06:00')), null);
});

test('switching the flag off hides every stage', () => {
  assert.equal(getHolidayMessage(new Date('2026-12-24T09:00:00-06:00'), false), null);
  assert.equal(getNextHolidayBoundary(new Date('2026-12-24T09:00:00-06:00'), false), null);
});

test('stages run back to back with no gaps or overlaps', () => {
  for (let i = 1; i < HOLIDAY_STAGES.length; i += 1) {
    assert.equal(HOLIDAY_STAGES[i].startsAt, HOLIDAY_STAGES[i - 1].endsAt);
  }
});

test('next boundary lets an open page switch on time, then stops', () => {
  assert.equal(
    getNextHolidayBoundary(new Date('2026-12-15T12:00:00-06:00')),
    Date.parse('2026-12-21T00:00:00-06:00'),
  );
  assert.equal(
    getNextHolidayBoundary(new Date('2026-12-24T09:00:00-06:00')),
    Date.parse('2026-12-24T13:00:00-06:00'),
  );
  assert.equal(getNextHolidayBoundary(new Date('2027-01-02T00:00:00-06:00')), null);
});

test('no dash separators in any copy', () => {
  for (const stage of HOLIDAY_STAGES) {
    for (const text of [stage.message, stage.shortMessage]) {
      assert.doesNotMatch(text, /[–—]| - /);
    }
  }
});

test('phone copy stays short enough for two lines at 320px', () => {
  for (const stage of HOLIDAY_STAGES) {
    assert.ok(stage.shortMessage.length <= 70, `${stage.id}: ${stage.shortMessage.length} chars`);
  }
});

// NEXT_PUBLIC_PREVIEW_NOW fakes the clock in development only.
function stageWithPreview(nodeEnv) {
  const script =
    "import('./lib/holidayHours.ts').then((m) => console.log(m.getHolidayStage(m.getHolidayNow())?.id ?? 'none'))";
  return execFileSync(process.execPath, ['--input-type=module', '-e', script], {
    cwd: fileURLToPath(new URL('..', import.meta.url)),
    env: { ...process.env, NODE_ENV: nodeEnv, NEXT_PUBLIC_PREVIEW_NOW: '2026-12-24T09:00:00-06:00' },
    encoding: 'utf8',
  }).trim();
}

test('preview clock works in development', () => {
  assert.equal(stageWithPreview('development'), 'christmas-eve-today');
});

test('preview clock is ignored in production', () => {
  assert.notEqual(stageWithPreview('production'), 'christmas-eve-today');
});

test('footer list shows from 16 Dec to the end of 1 Jan only', () => {
  assert.equal(isFooterHoursVisible(Date.parse('2026-12-15T23:59:59-06:00')), false);
  assert.equal(isFooterHoursVisible(Date.parse('2026-12-16T00:00:00-06:00')), true);
  assert.equal(isFooterHoursVisible(Date.parse('2026-12-20T12:00:00-06:00')), true);
  assert.equal(isFooterHoursVisible(Date.parse('2027-01-01T23:59:59-06:00')), true);
  assert.equal(isFooterHoursVisible(Date.parse('2027-01-02T00:00:00-06:00')), false);
  assert.equal(isFooterHoursVisible(Date.parse('2026-12-20T12:00:00-06:00'), false), false);
});
