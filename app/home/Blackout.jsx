'use client';
// Блекаут: доба в місті за графіком відключень (приклад) проти доби в діброві, де світло всі 24 години.
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BLACKOUT, img } from '../client';

// приклад графіка: світла немає 4 години через кожні 4–8 (умовна черга)
const OFF = new Set([0, 1, 2, 3, 8, 9, 10, 11, 16, 17, 18, 19]);

function Row({ label, sub, off, now, lit, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <div className="bx__row">
      <div className="bx__lab"><b>{label}</b><small>{sub}</small></div>
      <div className="bx__hours" role="img" aria-label={off ? 'Світло є 12 годин із 24' : 'Світло є 24 години з 24'}>
        {Array.from({ length: 24 }, (_, h) => {
          const dark = off && OFF.has(h);
          return (
            <motion.span key={h} className={`bx__h ${dark ? 'is-off' : 'is-on'} ${h === now ? 'is-now' : ''}`}
              initial={reduce ? false : { opacity: 0.15 }} animate={lit ? { opacity: 1 } : {}} transition={{ delay: delay + h * 0.035, duration: 0.25 }} />
          );
        })}
      </div>
      <div className="bx__sum">{off ? '12 год' : '24 год'}</div>
    </div>
  );
}

export default function Blackout() {
  const [now, setNow] = useState(null);
  const [lit, setLit] = useState(false);
  useEffect(() => setNow(new Date().getHours()), []);
  const offNow = now !== null && OFF.has(now);
  return (
    <section className="bx" id="svitlo">
      <div className="bx__bg" aria-hidden="true"><img src={img('gazebo5')} alt="" loading="lazy" /></div>
      <div className="wrap bx__in">
        <div className="bx__head">
          <p className="kicker">Працює навіть у блекаут</p>
          <h2 className="h2">У місті за графіком. <br />Тут — цілу добу</h2>
          <p className="lead">На території стоять потужні генератори. Коли в Києві вимикають світло, у діброві горять вікна, ресторан готує, сауна топиться.</p>
        </div>

        <motion.div className="bx__board" onViewportEnter={() => setLit(true)} viewport={{ once: true, amount: 0.4 }}>
          <div className="bx__scale" aria-hidden="true"><span /><div><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div><span /></div>
          <Row label="Київ" sub="приклад графіка, одна черга" off now={now} lit={lit} />
          <Row label="Dibrova Club" sub="генератори на території" now={now} lit={lit} delay={0.4} />
          {now !== null && (
            <p className="bx__now"><i />Зараз {String(now).padStart(2, '0')}:00 — {offNow ? 'у місті за цим графіком темно, а в котеджах світло й тепло' : 'за цим графіком світло є і там, і тут — до наступного відключення'}</p>
          )}
        </motion.div>

        <ul className="bx__facts">
          {BLACKOUT.map(([t, x], i) => (
            <li key={t}><span>0{i + 1}</span><b>{t}</b><small>{x}</small></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
