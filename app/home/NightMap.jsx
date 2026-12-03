'use client';
// Фішка 2: їхній план території (JPG у «Контактах»), перемальований нічною мапою. Координати — з їхньої схеми 1180×985.
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Reveal from '../Reveal';
import { img, SAUNA, GAZEBO } from '../client';
import { money } from '../lib/dates';

const COTTAGES = [[295, 245, '6'], [435, 150, '19–20'], [585, 225, '13–14'], [440, 320, '17–18'], [590, 320, '11–12'], [590, 420, '9–10'], [440, 460, '15–16'], [590, 515, '7–8'], [735, 595, '21–22']];

const SPOTS = [
  { id: 'main', x: 555, y: 625, t: 'ЦК', name: 'Центральний корпус', text: 'Ресторан із літньою терасою, банкетні зали й номери «Стандарт» і «Люкс». Тут же адміністратор.', photo: 'main', links: [['Номер «Стандарт»', '/zhytlo/nomer-standart/'], ['Номер «Люкс»', '/zhytlo/nomer-lyuks/'], ['Ресторан і меню', '/restoran/']] },
  { id: 'cot', x: 515, y: 370, t: '6–22', name: 'Котеджі серед дубів', text: 'Будинки стоять уздовж доріжок гаю, у кожного своя тераса. «Люкс» — у тихій зоні, окремо від інших.', photo: 'grove', links: [['Котедж «Сімейний»', '/zhytlo/kotedzh-simeinyi/'], ['Котедж «Люкс»', '/zhytlo/kotedzh-lyuks/'], ['Котедж «Стандарт»', '/zhytlo/kotedzh-standart/']] },
  { id: 'sauna', x: 300, y: 130, t: 'С', name: 'Сауна на дровах', text: `Липа й вільха, парна на 6 осіб, кімната відпочинку і бочка з холодною водою. ${money(SAUNA.hour)} за годину, мінімум 2 години.`, photo: 'sauna', links: [['Порахувати сауну', '#sauna']] },
  { id: 'gaz', x: 300, y: 400, t: 'А', name: 'Альтанки з барбекю', text: `Сім альтанок по території. Піч, фруктові дрова, решітка, шампури й посуд на ${GAZEBO.seats} осіб уже в ціні: ${money(GAZEBO.weekday)} у будні й ${money(GAZEBO.weekend)} у вихідні за ${GAZEBO.hours} години.`, photo: 'gazebo', links: [['Порахувати альтанку', '#sauna']] },
  { id: 'kids', x: 725, y: 460, t: 'Д', name: 'Дитячі майданчики й мотузковий парк', text: 'Два майданчики: до 12 років і для старших. Поруч канатне містечко, гойдалки, батут.', photo: 'territory', links: [] },
  { id: 'ball', x: 930, y: 495, t: 'В', name: 'Волейбол і баскетбол', text: 'Поле в тіні дубів. 75 грн за годину гри.', photo: null, links: [] },
  { id: 'cer', x: 178, y: 345, t: 'М', name: 'Майданчик для виїзної церемонії', text: 'Галявина для весільних церемоній просто неба. На неї дивиться тераса котеджу «Люкс».', photo: 'autumn', links: [['Котедж «Люкс»', '/zhytlo/kotedzh-lyuks/']] },
  { id: 'pic', x: 895, y: 135, t: 'П', name: 'Майданчик для пікніка', text: 'Коло з пеньків під деревами — для компаній, які хочуть посидіти без столу й стін.', photo: 'autumn2', links: [] },
  { id: 'river', x: 150, y: 60, t: '↑', name: 'Вихід до Унави', text: 'Окремий вихід із території до річки. Тут ловлять карася, коропа, окуня, ляща, лина й товстолобика. Снасті беріть свої.', photo: null, links: [] },
  { id: 'park', x: 1045, y: 820, t: 'P', name: 'Парковка й охорона', text: 'Біля в\'їзду — парковка й пост охорони. Другий пост — на вході з боку Унави.', photo: null, links: [] },
];

function useTrees() {
  return useMemo(() => {
    let s = 11; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const out = [];
    const inside = (x, y) => y > 60 + (x < 840 ? 0 : (x - 840) * 0.45) && y < 960 - x * 0.3 + (x > 900 ? 300 : 0) && x > 60 + Math.max(0, (520 - y) * 0.42) && x < 1150;
    for (let i = 0; i < 520 && out.length < 190; i++) { const x = 40 + rnd() * 1120, y = 40 + rnd() * 900; if (inside(x, y)) out.push([x, y, 9 + rnd() * 9]); }
    return out;
  }, []);
}

export default function NightMap() {
  const [sel, setSel] = useState('main');
  const trees = useTrees();
  const cur = SPOTS.find((s) => s.id === sel);

  return (
    <section className="nm" id="mapa">
      <div className="wrap">
        <div className="nm__head">
          <div>
            <Reveal as="p" className="kicker">Два гектари, план території</Reveal>
            <Reveal as="h2" className="h2">Діброва вночі</Reveal>
          </div>
          <Reveal as="p" className="lead" delay={0.1}>Торкніться точки на мапі: що там, скільки коштує і де бронювати.</Reveal>
        </div>
        <div className="nm__grid">
          <div className="nm__map">
            <svg viewBox="0 0 1180 985" role="img" aria-label="Нічна мапа території Dibrova Club">
              <defs>
                <radialGradient id="nmGlow"><stop offset="0" stopColor="#f3c27a" stopOpacity=".7" /><stop offset="1" stopColor="#f3c27a" stopOpacity="0" /></radialGradient>
                <filter id="nmBlur"><feGaussianBlur stdDeviation="6" /></filter>
              </defs>
              <path d="M44 528 L240 40 L860 30 L1150 190 L1160 880 L1060 905 L600 700 L60 580Z" className="nm__land" />
              <g className="nm__trees">{trees.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
              <g className="nm__paths">
                <path d="M385 125 V470 Q385 520 470 560" /><path d="M500 130 V575" /><path d="M660 130 V610" /><path d="M330 125 H660" /><path d="M500 130 H810 V720 L1060 870" />
                <path d="M70 525 Q200 500 330 520 T560 610" /><path d="M120 520 Q180 400 300 380 T385 440" /><path d="M660 590 H810" /><path d="M385 205 H330 V245" />
                <path d="M70 500 L240 40" className="nm__river" />
              </g>
              <g className="nm__houses">
                {COTTAGES.map(([x, y, n]) => (
                  <g key={n} transform={`translate(${x} ${y})`}>
                    <circle r="46" fill="url(#nmGlow)" className="nm__halo" />
                    <rect x="-34" y="-24" width="68" height="48" rx="3" className="nm__roof" />
                    <rect x="-20" y="-6" width="12" height="10" className="nm__win" /><rect x="8" y="-6" width="12" height="10" className="nm__win" />
                  </g>
                ))}
                <g transform="translate(555 625) rotate(18)"><circle r="90" fill="url(#nmGlow)" className="nm__halo" /><rect x="-80" y="-34" width="160" height="68" rx="3" className="nm__roof" />{[-56, -28, 0, 28, 56].map((x) => <rect key={x} x={x - 6} y="-6" width="12" height="10" className="nm__win" />)}</g>
                <g transform="translate(300 130)"><rect x="-30" y="-24" width="60" height="48" rx="3" className="nm__roof" /><rect x="-6" y="-5" width="12" height="10" className="nm__win" /></g>
                <rect x="890" y="440" width="85" height="110" className="nm__field" />
                <rect x="140" y="315" width="76" height="60" className="nm__field" transform="rotate(-10 178 345)" />
                <rect x="1000" y="770" width="120" height="70" className="nm__lot" transform="rotate(-20 1060 805)" />
              </g>
              <g className="nm__spots">
                {SPOTS.map((s) => (
                  <g key={s.id} transform={`translate(${s.x} ${s.y})`} className={`nm__spot ${sel === s.id ? 'is-on' : ''}`} onClick={() => setSel(s.id)}
                    role="button" tabIndex={0} aria-label={s.name} aria-pressed={sel === s.id} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSel(s.id))}>
                    <circle r="44" className="nm__ring" />
                    <circle r="30" className="nm__dot" />
                    <text dy="9" textAnchor="middle">{s.t}</text>
                  </g>
                ))}
              </g>
            </svg>
          </div>
          <div className="nm__panel">
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="nm__card">
                {cur.photo && <div className="nm__ph"><img src={img(cur.photo)} alt={cur.name} loading="lazy" /></div>}
                <h3>{cur.name}</h3>
                <p>{cur.text}</p>
                {!!cur.links.length && <div className="nm__links">{cur.links.map(([t, h]) => <Link key={h} href={h}>{t} →</Link>)}</div>}
              </motion.div>
            </AnimatePresence>
            <div className="nm__chips" role="group" aria-label="Місця на мапі">
              {SPOTS.map((s) => <button type="button" key={s.id} className={sel === s.id ? 'is-on' : ''} aria-pressed={sel === s.id} onClick={() => setSel(s.id)}>{s.name}</button>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
