import { WaveText } from './WaveText';

export function LineReveal({ text, delay = 0, wave = false }: { text: string; delay?: number; wave?: boolean }) {
  return <p className="intro-copy line-reveal" aria-label={text}>
    <span className="reveal-mask" aria-hidden="true">
      <span className="reveal-line" style={{ '--line-delay': delay + 's' } as React.CSSProperties}>
        {wave ? <WaveText text={text}/> : text}
      </span>
    </span>
  </p>;
}
