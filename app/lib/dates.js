// Дати, ночі, ціни. Ніч рахується за днем заїзду: ніч з п'ятниці й суботи — за ціною «пт–сб».
export const MONTHS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const MONTHS_NOM = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
export const WD = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

export const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parse = (s) => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
export const short = (s) => { const d = parse(s); return d ? `${d.getDate()} ${MONTHS[d.getMonth()]}` : ''; };
export const shortWd = (s) => { const d = parse(s); return d ? `${WD[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}` : ''; };
export const money = (n) => `${Math.round(n).toLocaleString('uk-UA').replace(/,/g, ' ')} грн`;
export const plural = (n, one, few, many) => {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  if (b === 1) return one;
  return many;
};
export const nightsWord = (n) => `${n} ${plural(n, 'ніч', 'ночі', 'ночей')}`;

export function nightsList(from, to) {
  const a = parse(from), b = parse(to);
  if (!a || !b || b <= a) return [];
  const out = [];
  for (let d = new Date(a); d < b; d = addDays(d, 1)) out.push(new Date(d));
  return out;
}
export const isWeekendNight = (d) => d.getDay() === 5 || d.getDay() === 6;

export function quote(stay, from, to, opts = {}) {
  const list = nightsList(from, to);
  const wk = list.filter(isWeekendNight).length;
  const wd = list.length - wk;
  const extra = opts.extra && stay.extra ? 550 * list.length : 0;
  const hours = stay.hour ? (opts.early || 0) * stay.hour + (opts.late || 0) * stay.hour : 0;
  const base = wd * stay.weekday + wk * stay.weekend;
  return { nights: list.length, wd, wk, base, extra, hours, total: base + extra + hours };
}

// Демо-зайнятість: детерміновано від назви житла й дати, щоб календар виглядав живим і не стрибав.
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export function isBusy(slug, d) {
  const key = ymd(d);
  if (key >= '2026-12-30' && key <= '2027-01-01') return hash(slug + key) % 10 < 6; // Новий рік розбирають
  const weekend = d.getDay() === 5 || d.getDay() === 6;
  return hash(slug + key) % 100 < (weekend ? 38 : 14);
}
export const rangeFree = (slug, from, to) => nightsList(from, to).every((d) => !isBusy(slug, d));

export function monthGrid(year, month) {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // тиждень з понеділка
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7) cells.push(null);
  return cells;
}
