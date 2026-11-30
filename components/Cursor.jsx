import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';

// Follower cursor. Elements with data-cursor="Label" grow it and show the label.
export default function Cursor() {
  const ref = useRef(null);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');

    const el = ref.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });

    const move = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (!target) {
        setLabel('');
        gsap.to(el, { scale: 1, duration: 0.3 });
        return;
      }
      const text = target.getAttribute('data-cursor');
      setLabel(text || '');
      gsap.to(el, { scale: text ? 6 : 2.4, duration: 0.4, ease: 'expo.out' });
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 });

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden='true'
      className={`pointer-events-none fixed left-0 top-0 z-[70] -ml-2 -mt-2 flex h-4 w-4 items-center justify-center rounded-full bg-paper mix-blend-difference ${
        enabled ? 'block' : 'hidden'
      }`}>
      <span className='whitespace-nowrap font-mono text-[2px] uppercase tracking-[0.1em] text-ink'>{label}</span>
    </div>
  );
}
