import { BRAND, HALLS, CONTACT, img } from '../client';
import MenuSearch from './MenuSearch';
import prices from '../content/prices.json';

export const metadata = { title: `Ресторан і страви на виніс — ${BRAND.name}`, robots: { index: false, follow: false } };

const CATS = [
  ['Супи', /солянка|борщ|бульйон|суп/i],
  ['Салати', /салат/i],
  ['Гаряче', /нагетси|печінка|деруни|млинці з м|відбивна|вареники|медальйони|свинина|перепілка|курка|лосось|скумбрія|рибка/i],
  ['Гарніри', /пюре|фрі|рис|гречка/i],
  ['Сніданки й десерти', /пиріг|морозиво|омлет|сирники|млинці з сиром|млинці з яблук|сендвіч/i],
  ['Напої', /вода|сік|кава|молоко/i],
];

function parseItems() {
  const g = prices.find((x) => x.group.startsWith('Замовлення страв'));
  return g.items.map(([raw, price]) => {
    const s = raw.replace(/^•\s*/, '');
    const [head, weight] = s.split(' · ');
    const m = head.match(/^(.*?)\s*\((.*)\)\s*$/);
    const name = (m ? m[1] : head).replace(/[“”"]/g, '«').replace(/«([^«]*)«/g, '«$1»');
    const cat = (CATS.find(([, re]) => re.test(head)) || ['Інше'])[0];
    return { name, desc: m ? m[2] : '', weight: weight || '', price, cat };
  });
}

export default function Restoran() {
  const items = parseItems();
  return (
    <main className="rs">
      <section className="rs__top">
        <div className="rs__bg"><img src={img('dishes')} alt="" /></div>
        <div className="wrap rs__in">
          <p className="kicker">Ресторан {BRAND.name}</p>
          <h1 className="h1">Ресторан <br />і страви на виніс</h1>
          <p className="lead">Українська і європейська кухня, дитяче меню, літня тераса з видом на дубовий гай. Нижче — 49 страв, які можна замовити на виніс.</p>
        </div>
      </section>
      <section className="wrap rs__menu">
        <MenuSearch items={items} cats={CATS.map((c) => c[0])} />
      </section>
      <section className="rs__halls">
        <div className="wrap">
          <p className="kicker kicker--dark">Банкети, хрестини, весілля</p>
          <h2 className="h2">Зали</h2>
          <div className="rs__hgrid">
            {HALLS.map(([n, cap, area, eq, ph]) => (
              <article key={n} className="hall">
                <img src={img(ph)} alt={n} loading="lazy" />
                <h3>{n}</h3>
                <p><b>{cap}</b> · {area}</p>
                <p className="hall__eq">{eq}</p>
              </article>
            ))}
          </div>
          <a className="btn btn--dark" href={`tel:${CONTACT.tel}`}>Обговорити свято: {CONTACT.phone}</a>
        </div>
      </section>
    </main>
  );
}
