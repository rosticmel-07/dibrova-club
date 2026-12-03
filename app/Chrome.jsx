'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { NAV, CONTACT, BRAND } from './client';

export function Logo({ size = 34 }) {
  // лист дуба з жолудем — як у їхньому логотипі, перемальовано лінією
  return (
    <span className="logo">
      <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
        <path d="M20 35c0-8 0-15 1-22" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M21 13c-3-1-6 0-6 3 1 1 3 1 3 3-2 0-5 0-5 3 1 1 3 1 4 2-2 1-4 2-3 4 2 1 4-1 6-1M21 13c3-1 6 0 6 3-1 1-3 1-3 3 2 0 5 0 5 3-1 1-3 1-4 2 2 1 4 2 3 4-2 1-4-1-6-1" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <ellipse cx="29.5" cy="31" rx="3" ry="3.8" fill="var(--accent)" />
        <path d="M26.3 29.2c1-2.2 5.4-2.2 6.4 0z" fill="currentColor" />
      </svg>
      <span className="logo__t"><b>DIBROVA</b><i>club · Фастів</i></span>
    </span>
  );
}

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.documentElement.classList.toggle('menu-open', open); }, [open]);
  const bookHref = path.startsWith('/zhytlo/') ? '#book' : '/#zhytlo';
  return (
    <header className={`hdr ${solid || path !== '/' ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="hdr__in">
        <Link href="/" className="hdr__logo" aria-label={`${BRAND.name} — на головну`}><Logo /></Link>
        <nav className="hdr__nav" aria-label="Меню">
          {NAV.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
        </nav>
        <a className="hdr__tel" href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
        <Link href={bookHref} className="btn btn--line hdr__cta">Забронювати</Link>
        <button className="hdr__burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Закрити меню' : 'Відкрити меню'}>
          <span /><span />
        </button>
      </div>
      <div className="mnav" hidden={!open}>
        {NAV.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
        <a href={`tel:${CONTACT.tel}`} className="mnav__tel">{CONTACT.phone}</a>
        <div className="mnav__soc">
          <a href={CONTACT.telegram} target="_blank" rel="noreferrer">Telegram</a>
          <a href={CONTACT.viber}>Viber</a>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__in">
        <div>
          <Logo size={40} />
          <p className="ftr__addr">{CONTACT.address}</p>
        </div>
        <div className="ftr__col">
          {CONTACT.phones.map(([p, t]) => <a key={p} href={`tel:${t}`}>{p}</a>)}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
        <div className="ftr__col">
          <a href={CONTACT.telegram} target="_blank" rel="noreferrer">Telegram</a>
          <a href={CONTACT.viber}>Viber</a>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={CONTACT.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
      <div className="wrap ftr__demo">Демо-версія сайту від Bridge Agency. Бронювання й вільні дати в демо умовні, ціни — з сайту dibrovaclub.com.ua.</div>
    </footer>
  );
}
