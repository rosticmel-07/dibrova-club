'use client';
import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Reveal from '../Reveal';
import { useTrip } from '../Trip';
import { STAYS, WHO, img } from '../client';
import { quote, money, nightsWord, short, rangeFree } from '../lib/dates';

function Price({ stay, trip }) {
  const q = quote(stay, trip.from, trip.to);
  if (!q.nights) {
    return (
      <div className="st__price">
        <span><small>будні</small>{money(stay.weekday)}</span>
        <span><small>пт–сб</small>{money(stay.weekend)}</span>
        <em>за ніч</em>
      </div>
    );
  }
  const free = rangeFree(stay.slug, trip.from, trip.to);
  return (
    <div className="st__price st__price--q">
      <span><small>{short(trip.from)} — {short(trip.to)}, {nightsWord(q.nights)}</small>{money(q.total)}</span>
      <em className={free ? 'is-free' : 'is-busy'}>{free ? 'дати вільні' : 'частина дат зайнята'}</em>
    </div>
  );
}

export default function Stays() {
  const { trip } = useTrip();
  const [who, setWho] = useState('all');
  const guests = trip.adults + trip.kids;
  const list = STAYS.filter((s) => (who === 'all' || s.for.includes(who)) && (trip.kind === 'all' || s.kind === trip.kind));
  const tooMany = (s) => trip.adults > s.guests;

  return (
    <section className="st" id="zhytlo">
      <div className="wrap">
        <div className="st__head">
          <div>
            <Reveal as="p" className="kicker">Три котеджі й два типи номерів</Reveal>
            <Reveal as="h2" className="h2">Де ночувати</Reveal>
          </div>
          <Reveal className="st__who" delay={0.1}>
            <span>Хто їде:</span>
            <div role="group" aria-label="Хто їде">
              {WHO.map(([k, t]) => <button type="button" key={k} className={who === k ? 'is-on' : ''} aria-pressed={who === k} onClick={() => setWho(k)}>{t}</button>)}
            </div>
          </Reveal>
        </div>
        <ul className="st__list">
          <AnimatePresence initial={false}>
            {list.map((s, i) => (
              <motion.li key={s.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="st__row">
                <Link href={`/zhytlo/${s.slug}/`} className="st__card">
                  <div className="st__img"><img src={img(s.photos[0])} alt={s.name} loading="lazy" /><span className="st__n">0{i + 1}</span></div>
                  <div className="st__body">
                    <p className="st__kind">{s.kind === 'cottage' ? 'Окремий котедж' : 'Номер у головному корпусі'} · {s.area} м²</p>
                    <h3>{s.name}</h3>
                    <p className="st__lead">{s.lead}</p>
                    <ul className="st__facts">
                      <li>до {s.guests} гостей{s.extra ? ' + дод. місце' : ''}</li>
                      <li>{s.beds}</li>
                      <li>{s.baths}</li>
                    </ul>
                    {tooMany(s) && <p className="st__warn">На {trip.adults} дорослих тут тісно — гляньте «Сімейний» або візьміть два варіанти.</p>}
                    {!tooMany(s) && guests > s.guests && s.extra && <p className="st__warn st__warn--ok">Для дитини поставлять додаткове місце — 550 грн за ніч.</p>}
                  </div>
                  <div className="st__side">
                    <Price stay={s} trip={trip} />
                    <span className="btn btn--fire st__go">{trip.from && trip.to ? 'Бронювати ці дати' : 'Обрати дати'}</span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {!list.length && <p className="st__empty">Під такий запит варіантів немає — скиньте фільтр «Хто їде».</p>}
        <p className="st__note">Ціни зі сторінок кожного номера на dibrovaclub.com.ua. Прибирання й туристичний збір уже в ціні.</p>
      </div>
    </section>
  );
}
