import Link from 'next/link';
import Reveal from '../Reveal';
import { FAVORITES, HALLS, img } from '../client';

export default function Kitchen() {
  return (
    <section className="kt" id="restoran">
      <div className="wrap kt__in">
        <div className="kt__quote">
          <Reveal as="p" className="kicker kicker--dark">Ресторан у головному корпусі</Reveal>
          <Reveal as="blockquote" className="kt__q">
            «Дуже смачні сирники♥️ Приємне обслуговування.»
            <cite>відгук у Google</cite>
          </Reveal>
          <Reveal as="p" className="kt__lead" delay={0.1}>Українська і європейська кухня, дитяче меню, а влітку — тераса з видом на дубовий гай. А ще 49 страв можна замовити на виніс.</Reveal>
        </div>
        <Reveal className="kt__photos" delay={0.1}>
          <img src={img('dish')} alt="Страва ресторану Dibrova Club" loading="lazy" className="kt__p1" />
          <img src={img('borsch')} alt="Борщ зі сметаною і хлібом" loading="lazy" className="kt__p2" />
        </Reveal>
        <div className="kt__menu">
          <h3 className="kt__h3">З меню на виніс</h3>
          <ul>
            {FAVORITES.map(([n, w, p]) => (
              <li key={n}><span>{n}<small>{w}</small></span><i aria-hidden="true" /><b>{p} грн</b></li>
            ))}
          </ul>
          <Link href="/restoran/" className="btn btn--dark">Усе меню на виніс — 49 страв</Link>
        </div>
        <div className="kt__halls">
          <h3 className="kt__h3">Зали для свят</h3>
          <ul>
            {HALLS.map(([n, cap, area, eq]) => <li key={n}><b>{n}</b><span>{cap}</span><small>{area} · {eq}</small></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
