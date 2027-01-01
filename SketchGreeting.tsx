export function SketchGreeting() {
  return <span className="sketch-greeting" aria-hidden="true">
    <svg viewBox="0 0 60 78" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth="1.5">
        <path d="M10 17 13 5M19 17 22 5M12 12l8-2M29 5l-2 8m0 4 .3 .2"/>
      </g>
      <g className="sketch-hand">
        <path strokeWidth="1.25" d="M22 69c-2-5-6-8-10-13l-6-10c-2-4 1-6 4-3l7 7-4-21c-.7-5 3-6 4-2l5 17-1-23c0-5 4-5 5-1l3 21 2-19c.5-4 5-4 5 1l-1 22 5-14c2-5 6-3 4 2l-5 22c-1 6-5 10-9 14l-1 5"/>
        <g strokeWidth=".6" opacity=".7">
          <path d="M21 67q-4-9-9-13m7-7q7 2 9 10m-10 0q8-4 15-1m-11 9q5 2 10-1M14 31l3 10m6-18 2 14m9-12-1 12m8-3-3 11"/>
          <path d="M20 71q6 3 12 1m-13-3 13 2"/>
        </g>
        <g strokeWidth=".8" opacity=".6"><path d="M5 29l-2-4m45 0 4-5m-1 13 5-2"/></g>
      </g>
    </svg>
  </span>;
}

export function SketchLogo() {
  return <svg className="sketch-logo" viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <defs>
      <pattern id="graphite" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
        <path d="M0 0v3M1.6 0v3" stroke="currentColor" strokeWidth=".8"/>
      </pattern>
    </defs>
    <g fill="url(#graphite)" stroke="currentColor" strokeWidth=".65" strokeLinejoin="round">
      <path d="M8 30C28 17 56 13 68 23c14 13-6 29-26 35 14-9 26-23 19-31-8-9-30-4-53 3Z"/>
      <path d="m36 23 6-1-8 65-3 5 5-58Z"/>
      <path d="m32 64 49-28-6 9-13 8-8 37 2-36Z"/>
    </g>
    <path className="logo-orbit" d="M33 41C7 56 4 71 20 75c14 4 34-4 48-15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" pathLength="100"/>
    <path d="m84 19 2 7 6 2-6 2-2 7-2-7-6-2 6-2Z" fill="currentColor"/>
    <path d="m88 16 3-5m1 10 5-3M13 79l6 1m-3 3 8-1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity=".65"/>
  </svg>;
}
