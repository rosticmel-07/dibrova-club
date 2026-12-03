'use client';
// Новий рік: афіша зліва (липка), справа — одна нічна шкала на три дні. Лінія розгорається вогнем під час скролу.
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { NEW_YEAR, CONTACT, img } from '../client';
import { plural } from '../lib/dates';

// фото біля подій — лише ті, що є в них
const PHOTO = { 'Сауна на дровах із бочкою-купіллю': 'sauna2', 'Багаття з глінтвейном: проводжаємо рік, загадуємо бажання': 'bonfire' };
const DAYS = [['31', 'грудня', 'четвер'], ['1', 'січня', "п'ятниця"], ['2', 'січня', 'субота']];

function Countdown() {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const t = new Date(NEW_YEAR.start).getTime();
    const tick = () => setLeft(Math.max(0, t - Date.now()));
    tick(); const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  if (!left) return null;
  const d = Math.floor(left / 864e5), h = Math.floor((left % 864e5) / 36e5), m = Math.floor((left % 36e5) / 6e4);
  return (
    <div className="nyp__count" role="timer" aria-label={`До заселення ${d} днів ${h} годин`}>
      {[[d, plural(d, 'день', 'дні', 'днів')], [h, plural(h, 'година', 'години', 'годин')], [m, 'хв']].map(([v, w]) => (
        <span key={w}><b>{String(v).padStart(2, '0')}</b><small>{w}</small></span>
      ))}
    </div>
  );
}

export default function NewYear() {
  const line = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="nyp" id="novyi-rik">
      <div className="nyp__glow" aria-hidden="true" />
      <div className="wrap nyp__in">
        <aside className="nyp__poster">
          <p className="kicker">Новорічний вікенд · Dibrova Club</p>
          <h2 className="nyp__date">
            <span>31.12</span>
            <i aria-hidden="true">→</i>
            <span>02.01</span>
          </h2>
          <p className="nyp__title">Зустріти 2027 у засніженому лісі</p>
          <Countdown />
          <p className="nyp__inc">Проживання, харчування і вся програма — однією ціною за двох. Для номера й котеджу вона різна, назве адміністратор.</p>
          <div className="nyp__cta">
            <a className="btn btn--fire" href={CONTACT.telegram} target="_blank" rel="noreferrer">Запитати про вільні місця</a>
            <a className="nyp__tel" href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
          </div>
        </aside>

        <div className="nyp__line" ref={line}>
          <div className="nyp__rail" aria-hidden="true">
            <motion.div className="nyp__fire" style={{ scaleY: reduce ? 1 : fill }} />
          </div>
          {NEW_YEAR.days.map((day, i) => (
            <div className="nyp__day" key={i}>
              <div className="nyp__dhead">
                <b>{DAYS[i][0]}</b>
                <span>{DAYS[i][1]}<small>{DAYS[i][2]}</small></span>
              </div>
              <ol>
                {day.items.map(([t, x]) => {
                  const night = t.startsWith('22:30');
                  return (
                    <motion.li key={t + x} className={night ? 'is-night' : ''} initial={reduce ? false : { opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -15% 0px' }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}>
                      <time>{t}</time>
                      <div>
                        <p>{x}</p>
                        {PHOTO[x] && <img src={img(PHOTO[x])} alt="" loading="lazy" />}
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
