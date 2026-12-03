'use client';
// Календар діапазону: перший клік — заїзд, другий — виїзд. busy(d) — зайняті ночі (не можна перетнути).
import { useMemo, useState } from 'react';
import { MONTHS, MONTHS_NOM, monthGrid, ymd, today, addDays, parse } from './lib/dates';

export default function RangeCalendar({ from, to, onChange, busy, months = 2, priceOf }) {
  const t0 = today();
  const [base, setBase] = useState(() => { const f = parse(from) || t0; return new Date(f.getFullYear(), f.getMonth(), 1); });
  const [hover, setHover] = useState(null);
  const shown = useMemo(() => Array.from({ length: months }, (_, i) => new Date(base.getFullYear(), base.getMonth() + i, 1)), [base, months]);
  const minBase = new Date(t0.getFullYear(), t0.getMonth(), 1);

  const pick = (d) => {
    const k = ymd(d);
    if (!from || (from && to) || k <= from) { onChange({ from: k, to: '' }); return; }
    // виїзд: між заїздом і виїздом не має бути зайнятих ночей
    for (let x = parse(from); x < d; x = addDays(x, 1)) if (busy && busy(x)) { onChange({ from: k, to: '' }); return; }
    onChange({ from, to: k });
  };
  // поки обираємо виїзд: найпізніший можливий виїзд — ранок першої зайнятої ночі після заїзду
  const choosingOut = from && !to;
  const limit = useMemo(() => {
    if (!choosingOut || !busy) return null;
    let x = parse(from);
    for (let i = 0; i < 120; i++, x = addDays(x, 1)) if (busy(x)) return ymd(x);
    return null;
  }, [from, choosingOut, busy]);
  const endPreview = to || (choosingOut && hover && hover > from && (!limit || hover <= limit) ? hover : '');

  return (
    <div className="cal">
      <div className="cal__nav">
        <button type="button" onClick={() => setBase(new Date(base.getFullYear(), base.getMonth() - 1, 1))} disabled={base <= minBase} aria-label="Попередній місяць">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
        <button type="button" onClick={() => setBase(new Date(base.getFullYear(), base.getMonth() + 1, 1))} aria-label="Наступний місяць">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
      </div>
      <div className="cal__months" style={{ '--m': months }}>
        {shown.map((m) => (
          <div className="cal__month" key={m.getMonth()}>
            <div className="cal__title">{MONTHS_NOM[m.getMonth()]} {m.getFullYear()}</div>
            <div className="cal__grid cal__grid--head">{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'].map((w) => <span key={w}>{w}</span>)}</div>
            <div className="cal__grid" onMouseLeave={() => setHover(null)}>
              {monthGrid(m.getFullYear(), m.getMonth()).map((d, i) => {
                if (!d) return <span key={i} />;
                const k = ymd(d);
                const past = d < t0;
                const isBusy = !past && busy && busy(d);
                const inRange = from && endPreview && k > from && k < endPreview;
                const lastOut = choosingOut && limit === k;
                const cls = ['cal__d', past && 'is-past', isBusy && !lastOut && k !== to && 'is-busy', lastOut && 'is-last', k === from && 'is-from', k === endPreview && 'is-to', inRange && 'is-in', (d.getDay() === 5 || d.getDay() === 6) && 'is-wk'].filter(Boolean).join(' ');
                // зайнятий день можна обрати як виїзд (ніч перед ним вільна)
                const disabled = past || (choosingOut ? (k > from && limit && k > limit) || (isBusy && k <= from) : isBusy);
                return (
                  <button type="button" key={i} className={cls} disabled={disabled} onClick={() => pick(d)} onMouseEnter={() => setHover(k)}
                    aria-label={`${d.getDate()} ${MONTHS_NOM[d.getMonth()]}${lastOut ? ', останній можливий день виїзду' : isBusy ? ', зайнято' : ''}`} aria-pressed={k === from || k === to}>
                    <span>{d.getDate()}</span>
                    {k === from ? <small className="cal__tag">заїзд</small> : k === endPreview ? <small className="cal__tag">виїзд</small> : lastOut ? <small className="cal__tag">виїзд до 12</small> : priceOf && !past && !isBusy && <small>{priceOf(d)}</small>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {choosingOut && <p className="cal__hint">Тепер оберіть день виїзду{limit ? ` — не пізніше ${parse(limit).getDate()} ${MONTHS[parse(limit).getMonth()]}: з цієї ночі котедж уже зайнятий` : ''}.</p>}
    </div>
  );
}
