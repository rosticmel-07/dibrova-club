'use client';
import { useMemo, useState } from 'react';

export default function MenuSearch({ items, cats }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Усе');
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => (cat === 'Усе' || i.cat === cat) && (!s || (i.name + ' ' + i.desc).toLowerCase().includes(s)));
  }, [items, q, cat]);
  return (
    <div className="ms">
      <div className="ms__bar">
        <label className="ms__search">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.5" /></svg>
          <input type="search" placeholder="Сирники, борщ, деруни…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Пошук у меню" />
        </label>
        <div className="ms__cats" role="group" aria-label="Розділи меню">
          {['Усе', ...cats].map((c) => <button type="button" key={c} className={cat === c ? 'is-on' : ''} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      </div>
      <ul className="ms__list">
        {list.map((i) => (
          <li key={i.name}>
            <div><b>{i.name}</b>{i.desc && <small>{i.desc}</small>}</div>
            <span className="ms__w">{i.weight}</span>
            <b className="ms__p">{i.price} грн</b>
          </li>
        ))}
      </ul>
      {!list.length && <p className="ms__empty">Нічого не знайшли. Повне меню ресторану — у адміністратора.</p>}
    </div>
  );
}
