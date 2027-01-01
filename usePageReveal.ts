import { useEffect } from 'react';

export function usePageReveal(theme: 'light' | 'dark') {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(
      'main .toolbar, main .name-row, main .line-reveal, main .quick-links, main .section-title, main .experience-item, main .project, main .skills-list > div, main .story, main .contact-section > .muted, main .contact-email, main .footer'
    ));
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => elements.indexOf(a.target as HTMLElement) - elements.indexOf(b.target as HTMLElement));
      let delay = 0;
      visible.forEach(entry => {
        const element = entry.target as HTMLElement;
        element.style.setProperty('--reveal-delay', delay + 'ms');
        element.classList.add('page-revealed');
        observer.unobserve(element);
        const lines = element.querySelectorAll('.reveal-line').length;
        delay += lines ? 180 + Math.max(0, lines - 1) * 30 : 180;
      });
    }, { threshold: 0 });
    elements.forEach(element => {
      element.classList.add('page-reveal');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach(element => {
        element.classList.remove('page-reveal', 'page-revealed');
        element.style.removeProperty('--reveal-delay');
      });
    };
  }, [theme]);
}
