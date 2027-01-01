import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

const thoughts = [
  { date: 'Dec 19, 2026', text: 'We glorify something until we become its victims.' },
  { date: 'Nov 21, 2026', text: 'If you think long enough, you will find a solution, or the problem will disappear.' },
  { date: 'Oct 25, 2026', text: 'No one is completely wrong nor completely right.\n\nDepends on which side your comfortable with...' },
  { date: 'Oct 15, 2026', text: 'We see the best in things when we’re comfortable and the worst in things when we’re not.' },
  { date: 'Aug 27, 2026', text: "If U don't know, Doesn't mean it doesn't exist." },
  { date: 'Aug 3, 2026', text: "People aren't who they are, they are who you thought to be.\n\nWe Dress Up.\nAn Arbitrary imagination." },
];

export function Thoughts() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % thoughts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, reduced, index]);
  const move = (direction: number) => setIndex(i => (i + direction + thoughts.length) % thoughts.length);
  const thought = thoughts[index];
  return <section className="section" aria-labelledby="thoughts-title">
    <div className="section-title"><h2 id="thoughts-title">Thoughts</h2><span>From X</span></div>
    <div className="thoughts-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}>
      <article className="thought-card">
        <div className="thought-head">
          <img className="thought-avatar" src="/profile-avatar.png" alt="" width="36" height="36"/>
          <div><strong>@bunny0t1</strong> <span>· {thought.date}</span></div>
        </div>
        <p>{thought.text}</p>
      <div className="thought-controls">
        <a href="https://x.com/bunny0t1" target="_blank" rel="noopener noreferrer" className="thought-link">
          View profile <ArrowUpRight size={14}/>
        </a>
        <button className="icon-button" aria-label="Previous thought" onClick={() => move(-1)}><ChevronLeft size={13}/></button>
        <button className="icon-button" aria-label="Next thought" onClick={() => move(1)}><ChevronRight size={13}/></button>
      </div>
      </article>
    </div>
  </section>;
}
