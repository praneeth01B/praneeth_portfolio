import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, Moon, Sun, Twitter, Volume2, VolumeX, X, Maximize2 } from 'lucide-react';
import { stories } from './stories';
import { Starfall } from './Starfall';
import { DreamSky } from './DreamSky';
import { SketchGreeting, SketchLogo } from './SketchGreeting';
import { Thoughts } from './Thoughts';
import { LineReveal } from './LineReveal';
import { usePageReveal } from './usePageReveal';
import { EdgeDecorations } from './EdgeDecorations';
import { advanceReturnReveal } from './themeReveal.mjs';

const email = 'Praneethtatipamula01@gmail.com';
const github = 'https://github.com/praneeth01B';
const linkedin = 'https://www.linkedin.com/in/praneeth-tatipamula-877584254/';
const cv = '/Praneeth-Tatipamula-CV.pdf';
const experience = [
  { company: 'Trade Tower', role: 'Administration Executive Intern', date: 'Jul 2023 – Jul 2025', logo: 'trade-tower.png', text: 'Supported startup outreach, pitch documentation and incubation events, connecting founders, mentors and students.' },
  { company: 'Institutions Innovation Council · Woxsen University', role: 'Student Coordinator', date: 'Oct 2023 – Jul 2025', logo: 'iic.png', text: 'Established and coordinated 11 student-led innovation clubs and organized workshops and guest lectures.' },
  { company: 'MonkeyMonkAI', role: 'Management Executive', date: 'Aug 2024 – Jun 2025', logo: 'monkeymonk.png', text: 'Contributed to an AI travel platform for personalized trip planning, bookings and social networking.' },
];
const projects = [
  { name: 'Legal Aid Portal', image: 'legalai.png', description: 'An AI-assisted legal information portal designed to improve access to legal guidance and lawyer connectivity. I initiated the concept, coordinated the team and contributed to UI/UX and workflow planning.', tech: ['AI interface', 'UI/UX'], period: 'Semester 4' },
  { name: 'Rice Disease Detection System', image: 'croplens.png', description: 'A plant disease detection interface for leaf-image predictions and disease guidance. The underlying academic project used a PyTorch CNN and Flask, with 39 plant disease and healthy-leaf categories.', tech: ['PyTorch', 'Flask', 'Computer vision'], period: 'Semester 7' },
  { name: 'OptiBuy', image: 'optibuy.png', description: 'An e-commerce price comparison platform for comparing product prices and finding deals. I conceptualized the platform, led product ideation and designed the user experience.', tech: ['React.js', 'Node.js', 'Python', 'MongoDB'], period: 'Semester 5' },
  { name: 'Fieldwise', image: 'fieldwise.png', description: 'A crop recommendation dashboard using soil nutrients and environmental parameters. I led the team and contributed to model implementation, evaluation and interface development.', tech: ['Random Forest', 'Regression', 'Clustering'], period: 'Semester 6' },
  { name: 'AI-Powered Heart Disease Risk Assessment System', image: '', description: 'A machine learning project estimating potential heart-related risks using logistic regression and a simulated dataset. I defined objectives, developed the ML approach and designed the prediction workflow.', tech: ['Logistic regression', 'Machine learning'], period: 'Semester 3' },
];
const projectLinks = [
  import.meta.env.VITE_LEGAL_AI_URL,
  import.meta.env.VITE_RICE_DETECTION_URL,
  import.meta.env.VITE_OPTIBUY_URL,
  import.meta.env.VITE_FIELDWISE_URL,
  import.meta.env.VITE_HEART_PROJECT_URL,
] as (string | undefined)[];
const extraImages: Record<string, string[]> = {
  'Rice Disease Detection System': ['crop-study.png', 'crop-original.png'],
  Fieldwise: ['field-original.png'],
};
const skills = [
  { label: 'Languages', value: 'Python, JavaScript, SQL, HTML, CSS · Previously used, now vibe coding' },
  { label: 'Startup Skills', value: 'Product Strategy, Business Development, Ideation, Market Research, Startup Operations' },
  { label: 'Tools', value: 'Git, GitHub, Flask, Tkinter, VS Code, Canva' },
  { label: 'Design & product', value: 'UI/UX, product design, user-centred design, design thinking, product ideation' },
];

function readPreference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Storage may be unavailable. */ }
}
function initialTheme(): 'light' | 'dark' {
  const value = readPreference('portfolio-theme');
  if (value === 'light' || value === 'dark') return value;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function App() {
  const [theme, setTheme] = useState(initialTheme);
  usePageReveal(theme);
  const themeTransition = useRef<{ skipTransition: () => void } | null>(null);
  const themeButton = useRef<HTMLButtonElement>(null);
  const [returnGlow, setReturnGlow] = useState(false);
  const revealPhase = useRef(readPreference('portfolio-return-reveal') === 'done' ? 'done' : 'seeking');
  const [sound, setSound] = useState(false);
  const [bunnyName, setBunnyName] = useState(false);
  const bunnyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const cvDialog = useRef<HTMLDialogElement>(null);
  const cvTrigger = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const lastHover = useRef(0);
  const play = (kind: 'click' | 'hover' | 'theme' | 'image', enabled = sound) => {
    if (!enabled) return;
    try {
      if (!audio.current && kind === 'hover') return;
      if (!audio.current) audio.current = new AudioContext();
      const ctx = audio.current;
      const emit = () => {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      // Short, rounded plucks with a quiet upper partial for a tactile feel.
      const soundShape = {
        hover: { pitch: 760, volume: 0.85, decay: 0.075 },
        click: { pitch: 480, volume: 0.85, decay: 0.085 },
        theme: { pitch: 350, volume: 0.85, decay: 0.14 },
        image: { pitch: 560, volume: 0.85, decay: 0.12 },
      }[kind];
      const output = ctx.createGain();
      output.gain.setValueAtTime(0.0001, now);
      output.gain.exponentialRampToValueAtTime(soundShape.volume, now + 0.004);
      output.gain.exponentialRampToValueAtTime(0.0001, now + soundShape.decay);
      output.connect(ctx.destination);
      let remaining = 2;
      for (const [ratio, level] of [[1, 1], [2.01, 0.16]]) {
        const oscillator = ctx.createOscillator();
        const partial = ctx.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(soundShape.pitch * ratio, now);
        oscillator.frequency.exponentialRampToValueAtTime(soundShape.pitch * ratio * 0.94, now + soundShape.decay);
        partial.gain.value = level;
        oscillator.connect(partial);
        partial.connect(output);
        oscillator.onended = () => {
          oscillator.disconnect();
          partial.disconnect();
          if (--remaining === 0) output.disconnect();
        };
        oscillator.start(now);
        oscillator.stop(now + soundShape.decay + 0.01);
      }
      };
      if (ctx.state === 'suspended' && kind !== 'hover') {
        void ctx.resume().then(emit).catch(() => {});
      } else {
        emit();
      }
    } catch { /* Audio is optional. */ }
  };
  const changeTheme = (button: HTMLButtonElement) => {
    play('theme');
    const next = theme === 'light' ? 'dark' : 'light';
    const update = () => {
      document.documentElement.dataset.theme = next;
      flushSync(() => setTheme(next));
    };
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void };
    };
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update();
      return;
    }
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    themeTransition.current?.skipTransition();
    const transition = doc.startViewTransition(update);
    themeTransition.current = transition;
    void transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 650, easing: 'cubic-bezier(.22,.7,.2,1)', pseudoElement: '::view-transition-new(root)' } as KeyframeAnimationOptions,
      );
    }).catch(() => {});
    void transition.finished.then(() => {
      if (themeTransition.current === transition) themeTransition.current = null;
    }).catch(() => {});
  };
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    savePreference('portfolio-theme', theme);
  }, [theme]);
  useEffect(() => {
    if (revealPhase.current === 'done') return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      revealPhase.current = advanceReturnReveal(revealPhase.current, y, maxScroll);
      if (revealPhase.current !== 'done') return;
      savePreference('portfolio-return-reveal', 'done');
      if (theme === 'dark' && themeButton.current) changeTheme(themeButton.current);
      else setReturnGlow(true);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    check();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [theme, sound]);
  useEffect(() => {
    if (!returnGlow) return;
    const timer = window.setTimeout(() => setReturnGlow(false), 900);
    return () => window.clearTimeout(timer);
  }, [returnGlow]);
  useEffect(() => () => { if (bunnyTimer.current) clearTimeout(bunnyTimer.current); }, []);
  useEffect(() => {
    if (!sound) return;
    // Returning visitors may have opted in, but browsers still require a gesture
    // before allowing an AudioContext to run in a new page.
    const unlock = () => {
      try {
        if (!audio.current) audio.current = new AudioContext();
        if (audio.current.state === 'suspended') void audio.current.resume().catch(() => {});
      } catch { /* Audio is optional. */ }
    };
    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('keydown', unlock, true);
    return () => {
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('keydown', unlock, true);
    };
  }, [sound]);
  useEffect(() => {
    if (!cvOpen) return;
    const modal = cvDialog.current;
    modal?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      modal?.close();
      document.body.style.overflow = '';
      cvTrigger.current?.focus();
    };
  }, [cvOpen]);
  useEffect(() => {
    if (lightbox === null) return;
    const modal = dialog.current;
    modal?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      modal?.close();
      document.body.style.overflow = '';
      lastTrigger.current?.focus();
    };
  }, [lightbox]);
  const openImage = (index: number, trigger: HTMLElement) => {
    lastTrigger.current = trigger;
    play('image');
    setImageIndex(0);
    setLightbox(index);
  };
  const gallery = lightbox === null ? [] : [projects[lightbox].image, ...(extraImages[projects[lightbox].name] || [])].filter(Boolean);
  const moveImage = (direction: number) => {
    play('image');
    setImageIndex(i => (i + direction + gallery.length) % gallery.length);
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };
  const hover = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest('[data-hover-sound],a,button');
    if (!target || (e.relatedTarget instanceof Node && target.contains(e.relatedTarget))) return;
    if (Date.now() - lastHover.current < 140) return;
    lastHover.current = Date.now();
    play('hover');
  };
  const links = [
    { label: 'Email', href: 'mailto:' + email, icon: Mail },
    { label: 'Twitter', href: 'https://twitter.com/bunny0t1', icon: Twitter },
    { label: 'LinkedIn', href: linkedin, icon: Linkedin },
    { label: 'GitHub', href: github, icon: Github },
    { label: 'CV', href: cv, icon: Download },
  ];
  return <div id="top" className="page" onMouseOver={hover} onClickCapture={e => {
    const control = (e.target as Element).closest('a,button,summary');
    if (control && !control.hasAttribute('data-sound-toggle') && !sound) {
      play('click', true);
      setSound(true);
    }
  }} onClick={e => {
    if ((e.target as HTMLElement).closest('a,summary')) play('click');
  }}>
    {returnGlow && <div className="return-glow" aria-hidden="true"/>}
    <EdgeDecorations theme={theme}/>
    {theme === 'dark' && <Starfall/>}
    {theme === 'light' && <DreamSky/>}
    <main className="mx-auto w-full max-w-[740px] px-6 sm:px-8">
      <header className="intro">
        <div className="toolbar flex items-center justify-between">
          <a href="#top" className="monogram" aria-label="Praneeth Tatipamula home"><SketchLogo/></a>
          <div className="flex items-center gap-2">
            <button className="icon-button" data-sound-toggle aria-label={sound ? 'Mute sound' : 'Enable sound'} aria-pressed={sound} title={sound ? 'Mute sound' : 'Enable sound'} onClick={() => { if (!sound) play('click', true); setSound(!sound); }}>{sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}</button>
            <button ref={themeButton} className="icon-button" aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} title="Switch theme" onClick={event => changeTheme(event.currentTarget)}>{theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}</button>
          </div>
        </div>
        <div className="hero-text">
          <div className={bunnyName ? 'name-row is-bunny' : 'name-row'}>
          <SketchGreeting/>
          <h1 className={bunnyName ? 'name-title is-bunny' : 'name-title'} aria-label="Praneeth Tatipamula"
            onPointerEnter={e => {
              if (e.pointerType !== 'mouse') return;
              if (bunnyTimer.current) clearTimeout(bunnyTimer.current);
              setBunnyName(true);
              bunnyTimer.current = setTimeout(() => setBunnyName(false), 1000);
            }}
            onPointerLeave={() => { if (bunnyTimer.current) clearTimeout(bunnyTimer.current); setBunnyName(false); }}
            onPointerCancel={() => { if (bunnyTimer.current) clearTimeout(bunnyTimer.current); setBunnyName(false); }}>
            <span className="name-original">Praneeth Tatipamula<span className="dot">.</span></span>
            <span className="name-surprise" aria-hidden="true">Bunny<span className="dot">.</span></span>
          </h1>
          <span className="name-pronunciation">/prə·neeth/</span>
          </div>
          <LineReveal wave text="I’m a 20-year-old aspiring entrepreneur, computer science student and curious thinker. Interested in startups, philosophy, technology, and the ideas that shape how we live and work."/>
          <LineReveal wave text="I enjoy building things, questioning assumptions, exploring human behaviour, and turning ideas into meaningful products. Always learning, experimenting, and looking for what’s next."/>
          <div className="quick-links flex flex-wrap gap-2">
            {links.map(({label, href, icon: Icon}) => label === 'Email'
              ? <span className="email-control" key={label}>
                <a className="link-chip" href={href}><Icon size={15}/> Email <ArrowUpRight size={13}/></a>
                <button className="copy-email" onClick={() => { play('click'); void copyEmail(); }} aria-label="Copy email address">{copiedEmail ? 'Copied!' : 'Copy'}</button>
              </span>
              : label === 'CV'
              ? <button className="link-chip" key={label} ref={cvTrigger} onClick={() => { play('click'); setCvOpen(true); }}><Icon size={15}/> CV</button>
              : href
              ? <a className="link-chip" href={href} key={label} download={label === 'CV' ? true : undefined} target={label === 'GitHub' || label === 'LinkedIn' || label === 'Twitter' ? '_blank' : undefined} rel={label === 'GitHub' || label === 'LinkedIn' || label === 'Twitter' ? 'noopener noreferrer' : undefined}><Icon size={15}/>{label}{label !== 'CV' && <ArrowUpRight size={13}/>}</a>
              : <span className="link-chip unavailable" key={label}><Icon size={15}/>{label} · link pending</span>)}
          </div>
        </div>
      </header>
      <section className="section" aria-labelledby="experience-title">
        <div className="section-title"><h2 id="experience-title">Experience</h2></div>
        <div className="experience-list">
          {experience.map(item => <article className="experience-item" data-hover-sound key={item.company}>
            <span className="company-logo-frame"><img className="company-logo" src={'/logos/' + item.logo} alt="" width="44" height="44" loading="lazy"/></span>
            <div className="min-w-0 flex-1"><div className="item-heading"><h3>{item.role}</h3><span className="date">{item.date}</span></div>
              <p className="company">{item.company}</p><p className="muted">{item.text}</p>
            </div>
          </article>)}
        </div>
      </section>
      <section className="section" aria-labelledby="projects-title">
        <div className="section-title"><h2 id="projects-title">Projects</h2><span>Academic work</span></div>
        <div className="project-list">
          {projects.map((p, i) => <article className="project" data-hover-sound key={p.name}>
            {p.image ? <button className="project-image" aria-label={'Enlarge ' + p.name + ' screenshot'} onClick={e => openImage(i, e.currentTarget)}>
              <img src={'/projects/' + p.image} alt={p.name + ' interface'} loading="lazy" decoding="async"/>
              <span className="expand-icon"><Maximize2 size={15}/></span>
            </button> : null}
            <div className="project-content">
              <div className="item-heading"><h3>{p.name}</h3><span className="date">{p.period}</span></div>
              <p className="muted">{p.description}</p>
              <div className="tags flex flex-wrap gap-1.5">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
              <a className="project-link" href={projectLinks[i] || github} target="_blank" rel="noopener noreferrer">At Github <ArrowUpRight size={14}/></a>
            </div>
          </article>)}
        </div>
      </section>
      <section className="section" aria-labelledby="skills-title">
        <div className="section-title"><h2 id="skills-title">Skills</h2></div>
        <div className="skills-list">{skills.map(s => <div key={s.label}><h3>{s.label}</h3><p className="muted">{s.value}</p></div>)}</div>
      </section>
      <section className="section" aria-labelledby="story-title">
        <div className="section-title"><h2 id="story-title">My Story</h2><span>Original writing</span></div>
        <div className="story-list">
          {stories.map(story => <details className="story" data-hover-sound key={story.title}>
            <summary><span><strong>{story.title}</strong><small>By P. T.</small></span><span className="story-indicator" aria-hidden="true">+</span></summary>
            <div className="story-text">{story.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
          </details>)}
        </div>
      </section>
      <Thoughts/>
      <section className="section contact-section" aria-labelledby="contact-title">
        <div className="section-title"><h2 id="contact-title">Contact</h2></div>
        <p className="muted">Have a project, opportunity or idea? You can reach me by email.</p>
        <span className="email-control contact-email">
          <a className="email-link" href={'mailto:' + email}><Mail size={16}/>{email}<ArrowUpRight size={14}/></a>
          <button className="copy-email" onClick={() => { play('click'); void copyEmail(); }} aria-label="Copy email address">{copiedEmail ? 'Copied!' : 'Copy'}</button>
        </span>
      </section>
      <footer className="footer"><span>Praneeth Tatipamula · Born 2006 · <time dateTime="2027-01">Updated Jan 2027</time></span><a href="#top" onClick={() => { if (window.scrollY > 80 && revealPhase.current !== 'done') revealPhase.current = 'at-bottom'; }}>Back to top <ArrowDown size={13} className="rotate-180"/></a></footer>
    </main>
    {cvOpen && <dialog ref={cvDialog} className="cv-dialog" aria-labelledby="cv-title" onCancel={e => { e.preventDefault(); setCvOpen(false); }} onClick={e => { if (e.target === e.currentTarget) setCvOpen(false); }}>
      <div className="cv-dialog-head">
        <h2 id="cv-title">Curriculum Vitae</h2>
        <div className="cv-header-actions">
          <a className="link-chip cv-download" href={cv} download><Download size={15}/> Download CV</a>
          <button className="icon-button" aria-label="Close CV preview" onClick={() => { play('click'); setCvOpen(false); }}><X size={18}/></button>
        </div>
      </div>
      <div className="cv-pages" aria-label="CV pages">
        {[1, 2, 3].map(page => <img key={page} src={'/cv/page-' + page + '.png'} alt={'Praneeth Tatipamula CV, page ' + page + ' of 3'} loading={page === 1 ? 'eager' : 'lazy'}/>)}
      </div>
    </dialog>}
    {lightbox !== null && <dialog ref={dialog} className="lightbox" aria-label={projects[lightbox].name + ' screenshot gallery'} onKeyDown={e => {
      if (gallery.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); moveImage(e.key === 'ArrowLeft' ? -1 : 1); }
    }} onCancel={e => { e.preventDefault(); setLightbox(null); }} onClick={e => { if (e.target === e.currentTarget) setLightbox(null); }}>
      <div className="lightbox-head"><span>{projects[lightbox].name}</span><button className="icon-button" aria-label="Close screenshot" onClick={() => { play('click'); setLightbox(null); }}><X size={18}/></button></div>
      <img src={'/projects/' + gallery[imageIndex]} alt={projects[lightbox].name + ' enlarged screenshot ' + (imageIndex + 1)}/>
      {gallery.length > 1 && <div className="gallery-nav">
        <button className="icon-button" aria-label="Previous screenshot" onClick={() => moveImage(-1)}><ArrowLeft size={16}/></button>
        <span>{imageIndex + 1} / {gallery.length}</span>
        <button className="icon-button" aria-label="Next screenshot" onClick={() => moveImage(1)}><ArrowRight size={16}/></button>
      </div>}
    </dialog>}
  </div>;
}

export default App;
