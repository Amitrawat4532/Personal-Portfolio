import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const WORDS = ['Design', 'Build', 'Animate', 'Ship'];

export default function Preloader({ onDone }) {
  const root = useRef(null);
  const count = useRef(null);

  useGSAP(
    () => {
      window.__lenis?.stop();
      const counter = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          window.__lenis?.start();
          onDone();
        },
      });

      tl.to(counter, {
        v: 100,
        duration: 2.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
        },
      })
        .to('.pl-bar', { scaleX: 1, duration: 2.2, ease: 'power2.inOut' }, 0);

      gsap.utils.toArray('.pl-word').forEach((word, i, all) => {
        tl.fromTo(word, { yPercent: 100 }, { yPercent: 0, duration: 0.45, ease: 'expo.out' }, i * 0.55);
        if (i < all.length - 1) tl.to(word, { yPercent: -100, duration: 0.4, ease: 'expo.in' }, i * 0.55 + 0.4);
      });

      tl.to('.pl-content', { opacity: 0, duration: 0.3 }, 2.4)
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=0.1');
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className='fixed inset-0 z-[80] flex flex-col justify-between bg-ink p-5 md:p-10'
      style={{ clipPath: 'inset(0 0 0% 0)' }}>
      <div className='pl-content label flex justify-between'>
        <span>Suchit Rawat</span>
        <span>Portfolio ©{new Date().getFullYear()}</span>
      </div>
      <div className='pl-content relative h-[1.1em] overflow-hidden font-serif text-5xl italic md:text-7xl'>
        {WORDS.map((w) => (
          <span key={w} className='pl-word absolute inset-0 translate-y-full'>
            {w}.
          </span>
        ))}
      </div>
      <div className='pl-content'>
        <div className='flex items-end justify-between'>
          <span className='label'>Loading experience</span>
          <span ref={count} className='display text-[22vw] leading-none md:text-[12vw]'>
            000
          </span>
        </div>
        <div className='mt-4 h-px w-full bg-line'>
          <div className='pl-bar h-full w-full origin-left scale-x-0 bg-paper' />
        </div>
      </div>
    </div>
  );
}
