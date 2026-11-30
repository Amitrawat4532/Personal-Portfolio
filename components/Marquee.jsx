import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { STACK } from '../constants/data';

// Infinite stack ticker that speeds up and flips direction with scroll velocity.
export default function Marquee() {
  const root = useRef(null);

  useGSAP(
    () => {
      const tween = gsap.to('.mq-track', { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
      let dir = 1;
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          if (self.direction !== dir) dir = self.direction;
          const boost = Math.min(Math.abs(self.getVelocity()) / 200, 6);
          gsap.to(tween, { timeScale: dir * (1 + boost), duration: 0.3, overwrite: true });
          gsap.to(tween, { timeScale: dir, duration: 1.2, delay: 0.3 });
        },
      });
    },
    { scope: root }
  );

  const items = [...STACK, ...STACK];

  return (
    <section ref={root} aria-label='Tech stack' className='overflow-hidden border-y border-line py-6 md:py-8'>
      <div className='mq-track flex w-max'>
        {items.map((s, i) => (
          <span key={i} className='flex items-center whitespace-nowrap text-4xl tracking-tight md:text-6xl' aria-hidden={i >= STACK.length}>
            <span className={i % 2 ? 'font-serif italic text-mute' : 'font-medium'}>{s}</span>
            <span className='mx-6 inline-block h-2 w-2 rounded-full bg-paper/40 md:mx-10' />
          </span>
        ))}
      </div>
    </section>
  );
}
