import { useEffect, useRef } from 'react';

export function WaveText({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = root.current;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!el || !media.matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>('.wave-letter'));
    const states = letters.map(() => ({ x: 0, v: 0, center: 0, row: 0, height: 0 }));
    let pointer = 0, pointerY = 0, activeRow = 0, measuredY = -Infinity, active = false, frame = 0, last = 0;
    const tick = (time: number) => {
      const dt = Math.min(2, (time - (last || time - 16)) / 16);
      last = time;
      let moving = false;
      states.forEach((s, i) => {
        const distance = s.center - pointer;
        const sameLine = Math.abs(s.row - activeRow) < 2;
        const envelope = active && sameLine ? Math.exp(-distance * distance / 2600) : 0;
        const target = envelope * Math.sin(time / 145 - distance / 22) * -3.2;
        s.v = (s.v + (target - s.x) * .17 * dt) * Math.pow(.72, dt);
        s.x += s.v * dt;
        letters[i].style.transform = 'translateY(' + s.x.toFixed(2) + 'px)';
        if (Math.abs(s.x) + Math.abs(s.v) > .025) moving = true;
      });
      if (active || moving) frame = requestAnimationFrame(tick);
      else {
        letters.forEach(letter => { letter.style.transform = ''; });
        frame = 0;
        last = 0;
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer = event.clientX;
      pointerY = event.clientY;
      if (!active || Math.abs(pointerY - measuredY) > 5) letters.forEach((letter, i) => {
        const rect = letter.getBoundingClientRect();
        states[i].center = rect.left + rect.width / 2;
        states[i].row = rect.top + rect.height / 2;
        states[i].height = rect.height;
      });
      measuredY = pointerY;
      activeRow = states.reduce((nearest, s) =>
        Math.abs(s.row - pointerY) < Math.abs(nearest - pointerY) ? s.row : nearest,
        states[0]?.row ?? pointerY);
      active = true;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => { active = false; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      letters.forEach(letter => { letter.style.transform = ''; });
    };
  }, [text]);
  return <span ref={root} className="wave-text">
    {text.split(' ').map((word, w) => <span key={w}>
      <span className="wave-word">{Array.from(word).map((letter, i) =>
        <span className="wave-letter" key={i}>{letter}</span>)}</span>{' '}
    </span>)}
  </span>;
}
