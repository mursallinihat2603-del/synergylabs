import {useEffect, useState, type CSSProperties} from 'react';
import {Sparkles, X} from 'lucide-react';
import {useLanguage} from '@/components/LanguageProvider';

export function NewYearCelebration() {
 const {t} = useLanguage();
 const [active, setActive] = useState(false);
 const [dismissed, setDismissed] = useState(false);
 useEffect(() => {
  // Construct after hydration so midnight follows the visitor's local timezone.
  const start = new Date(2027, 0, 1).getTime();
  const end = new Date(2027, 0, 2).getTime();
  let timer: ReturnType<typeof setTimeout>;
  const sync = () => {
   clearTimeout(timer);
   const now = Date.now();
   setActive(now >= start && now < end);
   // Recheck long waits safely; open tabs also switch at each date boundary.
   const boundary = now < start ? start : now < end ? end : null;
   if (boundary !== null) timer = setTimeout(sync, Math.min(boundary - now, 86_400_000));
  };
  sync();
  window.addEventListener('focus', sync);
  document.addEventListener('visibilitychange', sync);
  return () => {
   clearTimeout(timer);
   window.removeEventListener('focus', sync);
   document.removeEventListener('visibilitychange', sync);
  };
 }, []);
 if (!active || dismissed) return null;
 return <aside className="new-year-celebration" aria-label={t('New Year celebration')}>
  <div className="new-year-fireworks" aria-hidden="true">
   {[0, 1, 2, 3].map(burst => <div className={`new-year-burst new-year-burst-${burst}`} key={burst}>
    {Array.from({length:16}, (_, ray) => <i key={ray} style={{'--ray-angle':`${ray * 22.5}deg`, '--burst-delay':`${burst * .85}s`} as CSSProperties} />)}
   </div>)}
  </div>
  <div className="new-year-confetti" aria-hidden="true">
   {Array.from({length: 32}, (_, index) => <i key={index} style={{
    '--confetti-x': `${(index * 37) % 100}%`,
    '--confetti-delay': `${(index % 8) * .12}s`,
    '--confetti-turn': `${index % 2 ? 240 : -240}deg`,
   } as CSSProperties} />)}
  </div>
  <div className="new-year-card">
   <div className="new-year-brand"><Sparkles className="new-year-icon" aria-hidden="true" /><span>SYNERGY LABS</span></div>
   <div className="new-year-number" aria-hidden="true">2027<span>✦</span></div>
   <div role="status"><h2>{t('Synergy Labs congratulates your new year!')}</h2>
    <p>{t('Wishing you a joyful 2027, full of discovery. With love from Synergy Labs in Azerbaijan.')}</p>
   </div>
   <button type="button" className="new-year-close" aria-label={t('Dismiss New Year greeting')} onClick={() => setDismissed(true)}><X size={18} aria-hidden="true" /></button>
  </div>
 </aside>;
}