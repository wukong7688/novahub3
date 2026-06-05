import { useEffect, useRef, useState } from 'react';

const chars = [
  'a','b','c','d','e','f','g','h','i','j','k','l','m',
  'n','o','p','q','r','s','t','u','v','w','x','y','z',
  '0','1','2','3','4','5','6','7','8','9'
];

interface LetterRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function LetterReveal({ text, className = '', delay = 0 }: LetterRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const letters = text.split('');
    container.innerHTML = '';

    const spans = letters.map((char) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.dataset.final = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      if (char !== ' ') {
        span.style.minWidth = '0.6em';
      }
      container.appendChild(span);
      return span;
    });

    const promises = spans.map((span, index) => {
      return new Promise<void>((resolve) => {
        const d = delay + index * 0.04;
        const randomDelay = d + (Math.random() * 0.5 + 0.5);

        let interval: ReturnType<typeof setInterval>;

        const startScramble = () => {
          span.style.opacity = '1';
          interval = setInterval(() => {
            const randomChar = chars[Math.floor(Math.random() * chars.length)];
            span.textContent = randomChar;
          }, 50);
        };

        setTimeout(() => {
          startScramble();
        }, d * 1000);

        setTimeout(() => {
          clearInterval(interval);
          span.textContent = span.dataset.final || '';
          span.classList.add('letter-glow');
          resolve();
        }, randomDelay * 1000);
      });
    });

    Promise.all(promises).then(() => {
      setRevealed(true);
    });

    return () => {
      if (container) container.innerHTML = '';
    };
  }, [text, delay]);

  return (
    <span
      ref={containerRef}
      className={`inline-block ${className} ${revealed ? 'is-loaded' : 'is-loading'}`}
    />
  );
}
