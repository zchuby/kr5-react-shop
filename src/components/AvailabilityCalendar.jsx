// Календарь занятости зала: таблица «дни × временные слоты».
// Зелёная ячейка — слот свободен, красная — занят бронью.

import { TIME_SLOTS } from '../api/productsApi';
import { isHallFreeAt, busyRangeAt } from '../utils/productUtils';

const WEEKDAYS = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

// Ближайшие N дней от сегодня.
function nextDays(count) {
  const days = [];
  const today = new Date();

  for (let i = 0; i < count; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    days.push({
      iso: iso,
      label: (i === 0 ? 'сегодня, ' : i === 1 ? 'завтра, ' : '') + WEEKDAYS[d.getDay()] + ' ' + iso.slice(8) + '.' + iso.slice(5, 7)
    });
  }

  return days;
}

export default function AvailabilityCalendar({ product, bookings, days = 7 }) {
  const dates = nextDays(days);

  return (
    <section className="section" aria-label="Календарь занятости зала">
      <h2>Календарь занятости</h2>
      <p className="page-lead">
        Зелёное — свободно, красное — занято. Наведите на ячейку, чтобы увидеть бронь.
      </p>

      <div className="table-wrapper">
        <table className="calendar">
          <caption className="visually-hidden">Свободные и занятые часы зала по дням</caption>
          <thead>
            <tr>
              <th scope="col">Дата</th>
              {TIME_SLOTS.map((slot) => (
                <th key={slot} scope="col">{slot.slice(0, 2)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dates.map((day) => (
              <tr key={day.iso}>
                <th scope="row">{day.label}</th>
                {TIME_SLOTS.map((slot) => {
                  const free = product.isAvailable && isHallFreeAt(product, bookings, day.iso, slot);
                  const busy = free ? null : busyRangeAt(product, bookings, day.iso, slot);
                  const title = free
                    ? day.label + ' ' + slot + ' — свободно'
                    : day.label + ' ' + slot + ' — занято' + (busy ? ' (бронь ' + busy.from + '–' + busy.to + ')' : '');

                  return (
                    <td key={slot}>
                      <span
                        className={free ? 'calendar__cell calendar__cell--free' : 'calendar__cell calendar__cell--busy'}
                        title={title}
                        aria-label={title}
                      >
                        {free ? '·' : '×'}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="calendar__legend">
        <span className="calendar__cell calendar__cell--free" aria-hidden="true">·</span> свободно&nbsp;&nbsp;
        <span className="calendar__cell calendar__cell--busy" aria-hidden="true">×</span> занято
      </p>
    </section>
  );
}
