'use client';
// Свайпер на Embla: свайп, стрілки, точки. Все в межах контейнера.
import { Children, useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

export default function Carousel({ children, slide = '86%', desk = '32%', gap = 14, loop = false, label = 'Слайди', className = '', counter = false }) {
  const [ref, api] = useEmblaCarousel({ align: 'start', loop, containScroll: 'trimSnaps' });
  const [idx, setIdx] = useState(0);
  const [snaps, setSnaps] = useState([]);
  const [can, setCan] = useState({ prev: false, next: false });
  const sync = useCallback((a) => { setIdx(a.selectedScrollSnap()); setSnaps(a.scrollSnapList()); setCan({ prev: a.canScrollPrev(), next: a.canScrollNext() }); }, []);
  useEffect(() => {
    if (!api) return;
    sync(api); api.on('select', sync).on('reInit', sync);
    return () => { api.off('select', sync).off('reInit', sync); };
  }, [api, sync]);
  const items = Children.toArray(children);
  return (
    <div className={`car ${className}`} style={{ '--slide': slide, '--desk': desk, '--gap': `${gap}px` }} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="car__vp" ref={ref}>
        <div className="car__track">
          {items.map((c, i) => <div key={i} className="car__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} з ${items.length}`}>{c}</div>)}
        </div>
      </div>
      {snaps.length > 1 && (
        <div className="car__ui">
          {counter ? <span className="car__count">{String(idx + 1).padStart(2, '0')} / {String(snaps.length).padStart(2, '0')}</span> : (
            <div className="car__dots">{snaps.map((_, i) => <button key={i} className={i === idx ? 'is-on' : ''} onClick={() => api?.scrollTo(i)} aria-label={`До слайда ${i + 1}`} />)}</div>
          )}
          <div className="car__arrows">
            <button onClick={() => api?.scrollPrev()} disabled={!can.prev && !loop} aria-label="Назад"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
            <button onClick={() => api?.scrollNext()} disabled={!can.next && !loop} aria-label="Вперед"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
          </div>
        </div>
      )}
    </div>
  );
}
