import { useEffect, useRef, useState } from 'react';

type Cloud = { id: number; side: 'left' | 'right'; top: number; size: number };

function PuffyCloud({ cloud, onFinish }: { cloud: Cloud; onFinish: () => void }) {
  const id = 'cloud-' + cloud.id;
  const outline = 'M28 74 C12 73 9 62 14 53 C17 46 25 42 34 43 C35 29 47 21 61 25 C67 10 87 8 99 21 C112 16 129 24 132 38 C148 36 160 45 161 57 C174 61 175 76 161 81 C133 89 57 88 28 74Z';
  return <div className={'rain-cloud rain-cloud-' + cloud.side}
    style={{ top: cloud.top + '%', '--cloud-size': cloud.size } as React.CSSProperties}
    onAnimationEnd={event => { if (event.target === event.currentTarget) onFinish(); }}>
    <svg className="cloud-body" viewBox="0 0 184 100" aria-hidden="true">
      <defs>
        <linearGradient id={id + '-base'} x1="0" x2=".15" y1="0" y2="1">
          <stop stopColor="#ffffff"/><stop offset=".46" stopColor="#e5eff7"/><stop offset="1" stopColor="#a9bfd1"/>
        </linearGradient>
        <radialGradient id={id + '-puff'} cx=".32" cy=".2" r=".8">
          <stop stopColor="#ffffff"/><stop offset=".38" stopColor="#f5faff"/>
          <stop offset=".73" stopColor="#c8d9e7"/><stop offset="1" stopColor="#a9bfd1" stopOpacity=".15"/>
        </radialGradient>
        <clipPath id={id + '-clip'}><path d={outline}/></clipPath>
      </defs>
      <path d={outline} fill={'url(#' + id + '-base)'}/>
      <g clipPath={'url(#' + id + '-clip)'}>
        {[[76,31,31,29],[111,36,28,27],[48,47,27,25],[135,51,27,23],[28,59,22,19],
          [83,53,34,27],[111,64,31,22],[151,67,23,18],[57,65,30,20]].map(([cx,cy,rx,ry], i) =>
          <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={'url(#' + id + '-puff)'}/>)}
      </g>
    </svg>
  </div>;
}

export function Clouds() {
  const [clouds, setClouds] = useState<Cloud[]>([]);
  const nextId = useRef(0);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = (delay: number) => {
      timer = setTimeout(() => {
        if (!motion.matches && !document.hidden) {
          const cloud: Cloud = {
            id: nextId.current++, side: Math.random() < .5 ? 'left' : 'right',
            top: 10 + Math.random() * 57, size: .85 + Math.random() * .3,
          };
          setClouds(previous => [...previous, cloud]);
        }
        schedule(9000 + Math.random() * 7000);
      }, delay);
    };
    const update = () => {
      if (timer) clearTimeout(timer);
      setClouds([]);
      if (!motion.matches) schedule(1800);
    };
    update();
    motion.addEventListener('change', update);
    return () => {
      if (timer) clearTimeout(timer);
      motion.removeEventListener('change', update);
    };
  }, []);
  return <div className="cloud-sky" aria-hidden="true">
    {clouds.map(cloud => <PuffyCloud key={cloud.id} cloud={cloud}
      onFinish={() => setClouds(previous => previous.filter(item => item.id !== cloud.id))}/>)}
  </div>;
}
