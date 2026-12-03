'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Carousel from '../../Carousel';
import RangeCalendar from '../../RangeCalendar';
import Reveal from '../../Reveal';
import { useTrip } from '../../Trip';
import { STAYS, STAY_RULES, CONTACT, img } from '../../client';
import { quote, money, nightsWord, shortWd, isBusy, rangeFree, isWeekendNight } from '../../lib/dates';

function Booking({ stay }) {
  const { trip, update, ready } = useTrip();
  const [extra, setExtra] = useState(false);
  const [early, setEarly] = useState(0);
  const [late, setLate] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '+380 ', note: '' });
  const [sent, setSent] = useState(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const busy = (d) => isBusy(stay.slug, d);
  const q = quote(stay, trip.from, trip.to, { extra, early, late });
  const free = q.nights > 0 && rangeFree(stay.slug, trip.from, trip.to);
  const phoneOk = form.phone.replace(/\D/g, '').length >= 12;

  const mask = (v) => {
    let d = v.replace(/\D/g, '');
    if (!d.startsWith('380')) d = '380' + d.replace(/^3?8?0?/, '');
    d = d.slice(0, 12);
    const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)];
    return `+${p[0]} ${p[1]}${p[2] ? ' ' + p[2] : ''}${p[3] ? ' ' + p[3] : ''}${p[4] ? ' ' + p[4] : ''}`.trim();
  };

  const submit = (e) => {
    e.preventDefault();
    if (!free || !form.name.trim() || !phoneOk) return;
    setSent({ ...q, from: trip.from, to: trip.to, name: form.name.trim(), phone: form.phone, n: 'D-' + String(Math.abs(trip.from.split('-').join('') * 7 + stay.weekday) % 9000 + 1000) });
  };

  if (!mounted || !ready) return <div className="bk bk--ph" aria-hidden="true" />;

  if (sent) {
    return (
      <motion.div className="bk bk--done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="kicker">Заявка {sent.n} · Демо</p>
        <h3>{stay.name} попередньо за вами</h3>
        <dl>
          <div><dt>Заїзд</dt><dd>{shortWd(sent.from)}, з {STAY_RULES.checkin}</dd></div>
          <div><dt>Виїзд</dt><dd>{shortWd(sent.to)}, до {STAY_RULES.checkout}</dd></div>
          <div><dt>Ночей</dt><dd>{sent.nights}</dd></div>
          <div><dt>До сплати</dt><dd>{money(sent.total)}</dd></div>
        </dl>
        <p>Адміністратор передзвонить на {sent.phone} і підтвердить бронь. Це демо: заявка нікуди не надсилається.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setSent(null)}>Змінити дати</button>
      </motion.div>
    );
  }

  return (
    <form className="bk" onSubmit={submit} id="book">
      <div className="bk__top">
        <p className="kicker">Бронювання · Демо</p>
        <p className="bk__rate"><b>{money(stay.weekday)}</b> будні · <b>{money(stay.weekend)}</b> пт–сб</p>
      </div>
      <RangeCalendar from={trip.from} to={trip.to} onChange={update} busy={busy} months={1}
        priceOf={(d) => `${Math.round((isWeekendNight(d) ? stay.weekend : stay.weekday) / 100) / 10}к`} />
      <p className="bk__legend"><span className="lg lg--free" />вільно <span className="lg lg--busy" />зайнято <span className="lg lg--in" />ваші ночі <span className="lg lg--wk" />ціна пт–сб</p>

      <div className="bk__opts">
        {stay.extra && (
          <label className="chk"><input type="checkbox" checked={extra} onChange={(e) => setExtra(e.target.checked)} /><span>Додаткове місце для дитини <small>550 грн за ніч</small></span></label>
        )}
        {stay.hour && (
          <div className="bk__hours">
            <div className="step step--inline"><div><b>Ранній заїзд</b><small>{stay.hour} грн/год</small></div>
              <div className="step__ctl"><button type="button" onClick={() => setEarly(Math.max(0, early - 1))} disabled={!early} aria-label="Менше годин раннього заїзду">−</button><output>{early}</output><button type="button" onClick={() => setEarly(Math.min(4, early + 1))} disabled={early >= 4} aria-label="Більше годин раннього заїзду">+</button></div></div>
            <div className="step step--inline"><div><b>Пізній виїзд</b><small>{stay.hour} грн/год</small></div>
              <div className="step__ctl"><button type="button" onClick={() => setLate(Math.max(0, late - 1))} disabled={!late} aria-label="Менше годин пізнього виїзду">−</button><output>{late}</output><button type="button" onClick={() => setLate(Math.min(4, late + 1))} disabled={late >= 4} aria-label="Більше годин пізнього виїзду">+</button></div></div>
          </div>
        )}
      </div>

      <AnimatePresence initial={false}>
        {q.nights > 0 && (
          <motion.div className="bk__sum" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <p className="bk__dates">{shortWd(trip.from)} → {shortWd(trip.to)} · {nightsWord(q.nights)}</p>
            <ul>
              {q.wd > 0 && <li><span>{q.wd} × будні</span><b>{money(q.wd * stay.weekday)}</b></li>}
              {q.wk > 0 && <li><span>{q.wk} × пт–сб</span><b>{money(q.wk * stay.weekend)}</b></li>}
              {q.extra > 0 && <li><span>Додаткове місце</span><b>{money(q.extra)}</b></li>}
              {q.hours > 0 && <li><span>Ранній заїзд / пізній виїзд</span><b>{money(q.hours)}</b></li>}
              <li><span>Прибирання, туристичний збір</span><b>в ціні</b></li>
            </ul>
            <p className="bk__total"><span>Разом</span><b>{money(q.total)}</b></p>
            {!free && <p className="bk__busy">Частина цих ночей зайнята — оберіть інші дати.</p>}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bk__form">
        <label><span>Ім'я</span><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" required /></label>
        <label><span>Телефон</span><input value={form.phone} onChange={(e) => setForm({ ...form, phone: mask(e.target.value) })} inputMode="tel" autoComplete="tel" required /></label>
      </div>
      <button className="btn btn--fire bk__go" disabled={!free || !form.name.trim() || !phoneOk}>
        {!q.nights ? 'Оберіть дати в календарі' : !free ? 'Дати зайняті' : `Забронювати за ${money(q.total)}`}
      </button>
      <p className="bk__fine">Бронь підтверджує адміністратор телефоном. Або дзвоніть одразу: <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></p>
    </form>
  );
}

export default function StayView({ slug }) {
  const stay = STAYS.find((s) => s.slug === slug);
  const others = STAYS.filter((s) => s.slug !== slug);
  return (
    <main className="sp">
      <section className="sp__top">
        <div className="wrap">
          <nav className="crumbs" aria-label="Навігація"><Link href="/">Головна</Link> / <Link href="/#zhytlo">Житло</Link> / <span>{stay.name}</span></nav>
          <div className="sp__title">
            <div>
              <p className="kicker">{stay.kind === 'cottage' ? 'Окремий котедж у дібровому гаю' : 'Номер у головному корпусі'}</p>
              <h1 className="h1">{stay.name}</h1>
            </div>
            <ul className="sp__specs">
              <li><b>{stay.area}</b><span>м²</span></li>
              <li><b>{stay.guests}</b><span>гостей</span></li>
              <li><b>{stay.rooms.split(' ')[0]}</b><span>{stay.rooms.split(' ').slice(1).join(' ')}</span></li>
            </ul>
          </div>
        </div>
        <div className="wrap sp__gal">
          <Carousel slide="92%" desk="62%" gap={12} label={`Фото: ${stay.name}`} counter>
            {stay.photos.map((p, i) => <img key={p} src={img(p)} alt={`${stay.name}, фото ${i + 1}`} loading={i < 2 ? 'eager' : 'lazy'} className="sp__photo" />)}
          </Carousel>
        </div>
      </section>

      <section className="wrap sp__grid">
        <div className="sp__info">
          <Reveal as="p" className="sp__lead">{stay.lead}</Reveal>
          <div className="sp__block">
            <h2 className="h3">Що всередині</h2>
            <ul className="ticks">{stay.inside.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="sp__block">
            <h2 className="h3">Деталі</h2>
            <dl className="sp__dl">
              <div><dt>Ліжка</dt><dd>{stay.beds}</dd></div>
              <div><dt>Ванна</dt><dd>{stay.baths}</dd></div>
              <div><dt>Вид</dt><dd>{stay.view}</dd></div>
              <div><dt>Додаткове місце</dt><dd>{stay.extra ? '550 грн за ніч' : 'немає'}</dd></div>
              <div><dt>Ранній заїзд / пізній виїзд</dt><dd>{stay.hour ? `${stay.hour} грн за годину` : 'за домовленістю'}</dd></div>
              {stay.trip && <div><dt>У відрядження</dt><dd>знижка 50%</dd></div>}
            </dl>
          </div>
          <div className="sp__block">
            <h2 className="h3">Правила</h2>
            <ul className="ticks ticks--muted">{STAY_RULES.list.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="sp__block sp__power">
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M13 2L5 14h6l-1 8 8-12h-6z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
            <p><b>Світло й тепло без перебоїв.</b> На території генератори: під час відключень у котеджах і номерах тепло, ресторан працює.</p>
          </div>
        </div>
        <aside className="sp__book"><Booking stay={stay} /></aside>
      </section>

      <section className="wrap sp__more">
        <h2 className="h2">Інші варіанти</h2>
        <Carousel slide="78%" desk="25%" gap={14} label="Інші котеджі й номери">
          {others.map((s) => (
            <Link key={s.slug} href={`/zhytlo/${s.slug}/`} className="mini">
              <img src={img(s.photos[0])} alt={s.name} loading="lazy" />
              <b>{s.name}</b>
              <span>від {money(s.weekday)} · {s.area} м² · до {s.guests} гостей</span>
            </Link>
          ))}
        </Carousel>
      </section>
    </main>
  );
}
