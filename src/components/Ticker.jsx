import { useEffect, useRef, useState } from 'react';
import './Ticker.css';

export const ecosystemTickerItems = ['Cars24', 'Loans24', 'Insure24', 'CarInfo', 'Vehicle Info', 'Team-BHP', 'Crashfree India', 'Deployment'];

/** Reusable scrolling text strip. Import explicitly where needed; absent from the homepage. */
export function Ticker({ items = ecosystemTickerItems, label = 'The company ecosystem' }) {
  const root = useRef(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => { element.dataset.paused = String(paused || !visible || document.hidden || motion.matches); };
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; update(); });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
    };
  }, [paused, items.length]);
  if (!items.length) return null;
  return <div className="ticker" ref={root} data-paused="true">
    <div className="ticker__viewport"><div className="ticker__run">
      <ul aria-label={label}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
      <ul aria-hidden="true">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div></div>
    <button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Resume ticker' : 'Pause ticker'}</button>
  </div>;
}
