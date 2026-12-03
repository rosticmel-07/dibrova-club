'use client';
import Reveal from '../Reveal';
import Carousel from '../Carousel';
import { ACTIVITIES, REVIEWS, RATING, CONTACT, img } from '../client';

export function Activities() {
  return (
    <section className="ac">
      <div className="wrap ac__in">
        <div className="ac__head">
          <Reveal as="p" className="kicker">Для дорослих і дітей</Reveal>
          <Reveal as="h2" className="h2">Чим зайнятися між обідом і вечерею</Reveal>
          <Reveal className="ac__ph" delay={0.1}><img src={img('territory')} alt="Територія Dibrova Club влітку" loading="lazy" /></Reveal>
        </div>
        <ol className="ac__list">
          {ACTIVITIES.map(([n, d, p], i) => (
            <Reveal as="li" key={n} delay={i * 0.04}>
              <b>{n}</b><span>{d}</span>{p ? <em>{p}</em> : <em className="is-free">без доплати</em>}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="rv" id="vidguky">
      <div className="wrap">
        <div className="rv__head">
          <div>
            <Reveal as="p" className="kicker">Що пишуть гості</Reveal>
            <Reveal as="h2" className="h2">Відгуки</Reveal>
          </div>
          <Reveal className="rv__score" delay={0.1}>
            <b>{RATING.score}</b><span><span className="stars" aria-hidden="true">★★★★<i>★</i></span>{RATING.count} відгуків у {RATING.source}<br />102 відгуки на сторінці «Відгуки» сайту</span>
          </Reveal>
        </div>
        <Carousel slide="88%" desk="33.333%" gap={16} label="Відгуки гостей">
          {REVIEWS.map((r, i) => (
            <figure className="rv__card" key={i}>
              <blockquote>{r.text}</blockquote>
              <figcaption>{r.src === 'Google' ? 'Google' : 'dibrovaclub.com.ua/vidhuky'}</figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

export function Road() {
  return (
    <section className="rd" id="doroga">
      <div className="wrap rd__in">
        <div>
          <Reveal as="p" className="kicker">Як доїхати</Reveal>
          <Reveal as="h2" className="h2">Година від Києва</Reveal>
          <Reveal as="p" className="lead" delay={0.1}>70 км трасою на Фастів. Комплекс на околиці міста, у дубовому гаю, навколо сосновий ліс, поруч річка Унава. Біля в'їзду — парковка під охороною.</Reveal>
          <address className="rd__addr">{CONTACT.address}</address>
          <div className="rd__btns">
            <a className="btn btn--fire" href={CONTACT.map} target="_blank" rel="noreferrer">Маршрут у Google Maps</a>
            <a className="btn btn--ghost" href={CONTACT.telegram} target="_blank" rel="noreferrer">Написати в Telegram</a>
          </div>
        </div>
        <ul className="rd__contacts">
          {CONTACT.phones.map(([p, t, n]) => <li key={p}><small>{n}</small><a href={`tel:${t}`}>{p}</a></li>)}
          <li><small>пошта</small><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          <li><small>заїзд / виїзд</small><span>14:00 / 12:00</span></li>
        </ul>
      </div>
    </section>
  );
}
