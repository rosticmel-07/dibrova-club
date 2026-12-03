'use client';
import { useState } from 'react';
import Reveal from '../Reveal';
import { SAUNA, GAZEBO, CONTACT, img } from '../client';
import { money } from '../lib/dates';

function Receipt({ title, rows, total, cta }) {
  return (
    <div className="rc">
      <p className="rc__t">{title}</p>
      <ul>{rows.map(([a, b]) => <li key={a}><span>{a}</span><i aria-hidden="true" /><b>{b}</b></li>)}</ul>
      <p className="rc__sum"><span>Разом</span><b>{money(total)}</b></p>
      <a className="btn btn--fire" href={`tel:${CONTACT.tel}`}>{cta}</a>
    </div>
  );
}

export default function Sauna() {
  const [h, setH] = useState(2);
  const [ex, setEx] = useState({ broom: 0, slippers: 0 });
  const [wk, setWk] = useState(false);
  const extras = SAUNA.extras.map(([k, t, p]) => [k, t, p, ex[k]]);
  const sTotal = h * SAUNA.hour + extras.reduce((a, [, , p, n]) => a + p * n, 0);

  return (
    <section className="sa" id="sauna">
      <div className="wrap">
        <div className="sa__head">
          <Reveal as="p" className="kicker">Після прогулянки</Reveal>
          <Reveal as="h2" className="h2">Сауна на дровах <br />і альтанка з вогнем</Reveal>
        </div>
        <div className="sa__grid">
          <article className="sa__card">
            <div className="sa__img"><img src={img('sauna')} alt="Сауна на дровах у Dibrova Club" loading="lazy" /></div>
            <div className="sa__body">
              <h3>Сауна</h3>
              <ul className="sa__facts">{SAUNA.facts.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="sa__ctl">
                <div className="step step--inline">
                  <div><b>Години</b><small>від {SAUNA.min}</small></div>
                  <div className="step__ctl">
                    <button type="button" onClick={() => setH(Math.max(SAUNA.min, h - 1))} disabled={h <= SAUNA.min} aria-label="Менше годин">−</button>
                    <output aria-live="polite">{h}</output>
                    <button type="button" onClick={() => setH(Math.min(6, h + 1))} disabled={h >= 6} aria-label="Більше годин">+</button>
                  </div>
                </div>
                {extras.map(([k, t, p, n]) => (
                  <div className="step step--inline" key={k}>
                    <div><b>{t}</b><small>{p} грн</small></div>
                    <div className="step__ctl">
                      <button type="button" onClick={() => setEx({ ...ex, [k]: Math.max(0, n - 1) })} disabled={!n} aria-label={`Менше: ${t}`}>−</button>
                      <output aria-live="polite">{n}</output>
                      <button type="button" onClick={() => setEx({ ...ex, [k]: Math.min(6, n + 1) })} disabled={n >= 6} aria-label={`Більше: ${t}`}>+</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Receipt title="Сауна" total={sTotal} cta="Зарезервувати час"
              rows={[[`${h} год × ${SAUNA.hour}`, money(h * SAUNA.hour)], ...extras.filter((e) => e[3]).map(([, t, p, n]) => [`${t} × ${n}`, money(p * n)]), ['Чай і простирадло', 'в ціні']]} />
          </article>

          <article className="sa__card">
            <div className="sa__img"><img src={img('gazebo5')} alt="Альтанка з барбекю ввечері" loading="lazy" /></div>
            <div className="sa__body">
              <h3>Альтанка з барбекю</h3>
              <ul className="sa__facts">{GAZEBO.inside.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="sa__ctl">
                <div className="seg" role="group" aria-label="День">
                  <button type="button" className={!wk ? 'is-on' : ''} aria-pressed={!wk} onClick={() => setWk(false)}>Будні</button>
                  <button type="button" className={wk ? 'is-on' : ''} aria-pressed={wk} onClick={() => setWk(true)}>Вихідні</button>
                </div>
                <p className="sa__small">Стіл на {GAZEBO.seats} осіб, поруч дитячий майданчик і мотузковий парк.</p>
              </div>
            </div>
            <Receipt title="Альтанка" total={wk ? GAZEBO.weekend : GAZEBO.weekday} cta="Забронювати альтанку"
              rows={[[`${GAZEBO.hours} години, ${wk ? 'вихідні' : 'будні'}`, money(wk ? GAZEBO.weekend : GAZEBO.weekday)], ['Дрова, решітка, посуд', 'в ціні']]} />
          </article>
        </div>
      </div>
    </section>
  );
}
