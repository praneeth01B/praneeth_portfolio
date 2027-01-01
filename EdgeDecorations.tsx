import { useEffect, useRef, useState } from 'react';

function LunarStudy({ side }: { side: 'left' | 'right' }) {
  const id = 'lunar-' + side;
  const craters = Array.from({ length: 42 }, (_, i) => {
    const angle = i * 2.39996;
    const radius = 30 * Math.sqrt((i + 1) / 43);
    return { x: 58 + Math.cos(angle) * radius, y: 59 + Math.sin(angle) * radius, r: 1.1 + (i % 5) * .8 };
  });
  return <svg viewBox="0 0 116 178" className="edge-art night-art" aria-hidden="true">
    <defs>
      <radialGradient id={id + '-shade'} cx=".25" cy=".25" r=".85">
        <stop stopColor="#c4cbd6" stopOpacity=".8"/><stop offset=".55" stopColor="#8392a8" stopOpacity=".65"/><stop offset="1" stopColor="#34445d" stopOpacity=".25"/>
      </radialGradient>
      <clipPath id={id + '-clip'}><circle cx="58" cy="59" r="36"/></clipPath>
    </defs>
    <g clipPath={'url(#' + id + '-clip)'}>
      <circle cx="58" cy="59" r="36" fill={'url(#' + id + '-shade)'}/>
      {craters.map((c, i) => <g key={i}>
        <ellipse cx={c.x} cy={c.y} rx={c.r} ry={c.r * .76} fill="#354357" opacity=".35"/>
        <path d={'M' + (c.x-c.r) + ' ' + c.y + 'q' + c.r + ' ' + (-c.r) + ' ' + (c.r*2) + ' 0'}
          stroke="#d7deea" strokeWidth=".55" fill="none" opacity=".65"/>
      </g>)}
      <circle cx="82" cy="47" r="38" fill="#172132" opacity=".67"/>
    </g>
    <circle cx="58" cy="59" r="36" fill="none" stroke="currentColor" strokeWidth=".65"/>
    <g fill="none" stroke="currentColor" strokeWidth=".65" opacity=".65">
      <path d="M13 19 35 11 51 20 79 9 101 25"/>
      <path d="M19 126h78M26 131h64M35 148q23-24 46 0" />
      <ellipse cx="58" cy="150" rx="27" ry="9"/>
    </g>
    <g fill="currentColor">{[[13,19],[35,11],[51,20],[79,9],[101,25]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="1.4"/>)}</g>
  </svg>;
}

function Astrolabe() {
  return <svg viewBox="0 0 116 178" className="edge-art night-art" aria-hidden="true">
    <g fill="none" stroke="currentColor">
      <circle cx="58" cy="88" r="40" strokeWidth="1.3"/>
      <circle cx="58" cy="88" r="36" strokeWidth=".65"/>
      <circle cx="58" cy="88" r="29" strokeWidth=".6"/>
      {Array.from({ length: 60 }, (_, i) => <path key={i} d={'M58 49v' + (i % 5 === 0 ? 5 : 2)}
        transform={'rotate(' + i * 6 + ' 58 88)'} strokeWidth={i % 5 === 0 ? 1 : .55}/>)}
      <g strokeWidth=".8">
        <ellipse cx="58" cy="88" rx="31" ry="12" transform="rotate(-35 58 88)"/>
        <ellipse cx="58" cy="88" rx="14" ry="31" transform="rotate(-35 58 88)"/>
        <path d="m33 108 51-40-20 29-31 11 25-20 26-20M58 43v-8m-5-3a5 5 0 1 1 10 0 5 5 0 1 1-10 0z"/>
        <path d="M33 145h50m-42 4h34M47 155q11-4 22 0" opacity=".6"/>
      </g>
    </g>
    <circle cx="58" cy="88" r="2" fill="currentColor"/>
  </svg>;
}

function TransformingStudy({ side }: { side: 'left' | 'right' }) {
  const visits = useRef(0);
  const reset = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [particles, setParticles] = useState<{ x: number; y: number; delay: number; size: number }[] | null>(null);
  useEffect(() => () => { if (reset.current) clearTimeout(reset.current); }, []);
  const scatter = () => {
    if (particles) return;
    visits.current = 0;
    setParticles(Array.from({ length: 18 }, () => ({
      x: (Math.random() - .5) * 180,
      y: (Math.random() - .5) * 220,
      delay: Math.random() * .35,
      size: 2 + Math.random() * 3,
    })));
    reset.current = setTimeout(() => setParticles(null), 2200);
  };
  const visit = () => {
    if (!particles && ++visits.current >= 3) scatter();
  };
  return <button type="button" className={'edge-night edge-' + side + (particles ? ' is-scattered' : '')}
    aria-label={side === 'left' ? 'Scatter lunar study into stars' : 'Scatter astrolabe into stars'}
    title="Hover three times to scatter the stars"
    onPointerEnter={e => { if (e.pointerType === 'mouse') visit(); }}
    onClick={e => { if (e.detail === 0) scatter(); else visit(); }}>
    {side === 'left' ? <LunarStudy side="left"/> : <Astrolabe/>}
    {particles && <span className="star-burst" aria-hidden="true">{particles.map((p, i) =>
      <span className="burst-star" key={i} style={{
        '--dx': p.x + 'px', '--dy': p.y + 'px', '--delay': p.delay + 's',
        width: p.size + 'px', height: p.size + 'px',
      } as React.CSSProperties}/>)}</span>}
  </button>;
}

export function EdgeDecorations({ theme }: { theme: 'light' | 'dark' }) {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 480px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 480px)');
    const update = () => setWide(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return <div className="edge-decor">
    {wide && theme === 'dark' && <><TransformingStudy side="left"/><TransformingStudy side="right"/></>}
  </div>;
}
