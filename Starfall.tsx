import { useEffect, useRef, useState } from 'react';

type Star = { id: number; left: number; top: number; distance: number; duration: number; delay: number };

export function Starfall() {
  const [stars, setStars] = useState<Star[]>([]);
  const nextId = useRef(0);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = (delay: number) => {
      timer = setTimeout(() => {
        if (!motion.matches && !document.hidden) {
          const count = 1 + Math.floor(Math.random() * 6);
          const burst = Array.from({ length: count }, () => ({
            id: nextId.current++,
            left: Math.random() * 94,
            top: Math.random() * 68,
            distance: 90 + Math.random() * 100,
            duration: 0.9 + Math.random() * 0.8,
            delay: Math.random() * 0.7,
          }));
          setStars(previous => [...previous, ...burst]);
        }
        const chance = Math.random();
        schedule((chance < 0.65 ? 15 : chance < 0.93 ? 20 : 25) * 1000);
      }, delay);
    };
    const update = () => {
      if (timer) clearTimeout(timer);
      setStars([]);
      if (!motion.matches) schedule(1000);
    };
    update();
    motion.addEventListener('change', update);
    return () => {
      if (timer) clearTimeout(timer);
      motion.removeEventListener('change', update);
    };
  }, []);
  return <div className="starfall" aria-hidden="true">
    {stars.map(star => <span key={star.id} className="falling-star"
      style={{
        left: star.left + '%',
        top: star.top + '%',
        '--distance': star.distance + 'px',
        animationDuration: star.duration + 's',
        animationDelay: star.delay + 's',
      } as React.CSSProperties}
      onAnimationEnd={() => setStars(previous => previous.filter(item => item.id !== star.id))}/>)}
  </div>;
}
