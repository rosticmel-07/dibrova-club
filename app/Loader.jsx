'use client';
// «Генератор заводиться»: у вікні котеджу двічі блимає світло, потім горить рівно й розливається на весь екран.
import { useEffect, useState } from 'react';

export default function Loader() {
  const [state, setState] = useState('on'); // on → glow → off
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || sessionStorage.getItem('dibrova-seen')) { setState('off'); return; }
    sessionStorage.setItem('dibrova-seen', '1');
    const a = setTimeout(() => setState('glow'), 1150);
    const b = setTimeout(() => setState('off'), 1900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (state === 'off') return null;
  return (
    <div className={`ldr ldr--${state}`} aria-hidden="true">
      <svg className="ldr__scene" viewBox="0 0 320 200">
        <g fill="#16222b">
          <path d="M30 170 L52 90 L74 170Z M60 170 L86 70 L112 170Z M228 170 L254 76 L280 170Z M262 170 L284 100 L306 170Z" />
        </g>
        <path d="M120 170 V122 L160 96 L200 122 V170Z" fill="#1d2a33" />
        <path d="M112 126 L160 92 L208 126" fill="none" stroke="#2c3b45" strokeWidth="3" />
        <rect className="ldr__win" x="146" y="128" width="28" height="24" rx="1" />
        <path d="M160 128v24M146 140h28" stroke="#1d2a33" strokeWidth="2" />
        <path d="M0 170 H320" stroke="#1d2a33" strokeWidth="2" />
      </svg>
      <div className="ldr__light" />
      <p className="ldr__cap">Dibrova Club</p>
    </div>
  );
}
