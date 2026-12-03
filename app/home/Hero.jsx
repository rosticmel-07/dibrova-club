'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useTrip } from '../Trip';
import RangeCalendar from '../RangeCalendar';
import { shortWd, nightsWord, nightsList } from '../lib/dates';
import { RATING, img } from '../client';

const EASE = [0.2, 0.7, 0.2, 1];
const KINDS = [['all', 'Котедж або номер'], ['cottage', 'Котедж'], ['room', 'Номер у корпусі']];

function Popover({ open, onClose, children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const off = (e) => { if (ref.current && !ref.current.parentElement.contains(e.target)) onClose(); };
    const esc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('pointerdown', off); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', off); document.removeEventListener('keydown', esc); };
  }, [open, onClose]);
  if (!open) return null;
  return <div ref={ref} className={`pop ${className}`}>{children}</div>;
}

function Stepper({ label, hint, value, min, max, onChange }) {
  return (
    <div className="step">
      <div><b>{label}</b>{hint && <small>{hint}</small>}</div>
      <div className="step__ctl">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Менше: ${label}`}>−</button>
        <output aria-live="polite">{value}</output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`Більше: ${label}`}>+</button>
      </div>
    </div>
  );
}

export default function Hero() {
  const { trip, update } = useTrip();
  const reduce = useReducedMotion();
  const [pop, setPop] = useState(null); // 'kind' | 'dates' | 'guests'
  const close = () => setPop(null);
  const n = nightsList(trip.from, trip.to).length;
  const words = ['Ліс,', 'де', 'завжди', 'світло'];

  const search = () => {
    setPop(null);
    document.getElementById('zhytlo')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section className="hero" aria-label="Перший екран">
      <div className="hero__bg">
        <img src={img('hero')} alt="Засніжена алея Dibrova Club з ліхтарями й альтанкою ввечері" fetchPriority="high" />
      </div>
      <div className="hero__fog hero__fog--a" aria-hidden="true" />
      <div className="hero__fog hero__fog--b" aria-hidden="true" />
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__in">
        <motion.p className="hero__kicker" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.8 }}>
          Дубовий гай у сосновому лісі · біля Фастова
        </motion.p>
        <h1 className="hero__h">
          {words.map((w, i) => (
            <motion.span key={i} initial={reduce ? false : { opacity: 0, y: 40, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 1.95 + i * 0.09, duration: 1, ease: EASE }}>{w}</motion.span>
          ))}
        </h1>
        <motion.p className="hero__sub" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 0.8 }}>
          Два гектари дубів над річкою Унава, 70 км від Києва. Котеджі й номери, сауна на дровах і ресторан, а генератори тримають світло й тепло, коли в місті його вимикають.
        </motion.p>

        <motion.div className="bar" role="search" aria-label="Пошук житла на дати" initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.55, duration: 0.9, ease: EASE }}>
          <div className="bar__f bar__f--kind">
            <button type="button" className="bar__btn" onClick={() => setPop(pop === 'kind' ? null : 'kind')} aria-expanded={pop === 'kind'}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-6 8 6v9H4z M10 20v-5h4v5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
              <span><small>Де ночувати</small>{KINDS.find((k) => k[0] === trip.kind)?.[1] || KINDS[0][1]}</span>
            </button>
            <Popover open={pop === 'kind'} onClose={close} className="pop--list">
              {KINDS.map(([k, t]) => <button type="button" key={k} className={trip.kind === k ? 'is-on' : ''} onClick={() => { update({ kind: k }); close(); }}>{t}</button>)}
            </Popover>
          </div>
          <div className="bar__f bar__f--dates">
            <button type="button" className="bar__btn" onClick={() => setPop(pop === 'dates' ? null : 'dates')} aria-expanded={pop === 'dates'}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
              <span><small>Заїзд</small>{trip.from ? shortWd(trip.from) : 'Оберіть дату'}</span>
            </button>
            <button type="button" className="bar__btn" onClick={() => setPop(pop === 'dates' ? null : 'dates')} aria-label="Дата виїзду">
              <span><small>Виїзд{n ? ` · ${nightsWord(n)}` : ''}</small>{trip.to ? shortWd(trip.to) : '—'}</span>
            </button>
            <Popover open={pop === 'dates'} onClose={close} className="pop--cal">
              <RangeCalendar from={trip.from} to={trip.to} onChange={(r) => { update(r); if (r.to) setTimeout(close, 250); }} months={2} />
              <p className="pop__note">Ночі з п'ятниці й суботи — за вихідною ціною.</p>
            </Popover>
          </div>
          <div className="bar__f bar__f--guests">
            <button type="button" className="bar__btn" onClick={() => setPop(pop === 'guests' ? null : 'guests')} aria-expanded={pop === 'guests'}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M3 20c.6-3.6 3-5.6 6-5.6s5.4 2 6 5.6 M16 5.5a3 3 0 010 5.6 M18 14.6c1.7.8 2.7 2.6 3 5.4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
              <span><small>Гості</small>{trip.adults} дор.{trip.kids ? ` + ${trip.kids} діт.` : ''}</span>
            </button>
            <Popover open={pop === 'guests'} onClose={close} className="pop--guests">
              <Stepper label="Дорослі" value={trip.adults} min={1} max={4} onChange={(v) => update({ adults: v })} />
              <Stepper label="Діти" hint="з дітьми можна в усі варіанти" value={trip.kids} min={0} max={3} onChange={(v) => update({ kids: v })} />
              <p className="pop__note">Більше 4 — кілька котеджів поруч або банкет із ночівлею: це підкаже адміністратор.</p>
            </Popover>
          </div>
          <button type="button" className="btn btn--fire bar__go" onClick={search}>
            Знайти
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </motion.div>

        <motion.a className="hero__rate" href="#vidguky" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.8 }}>
          <span className="stars" aria-hidden="true">★★★★<i>★</i></span> {RATING.score} у {RATING.source} · {RATING.count} відгуків · 102 відгуки гостей нижче
        </motion.a>
      </div>

      <a href="#novyi-rik" className="hero__down" aria-label="Гортати далі"><span /></a>
    </section>
  );
}
