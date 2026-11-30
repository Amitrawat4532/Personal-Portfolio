import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap';

export default function SectionHeading({ index, kicker, children, className = '' }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const split = SplitText.create('.sh-title', { type: 'lines', mask: 'lines' });
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%' },
      });
      gsap.from('.sh-rule', {
        scaleX: 0,
        duration: 1.4,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: root.current, start: 'top 90%' },
      });
      return () => split.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className={className}>
      <div className='label flex justify-between'>
        <span>({index})</span>
        <span>{kicker}</span>
      </div>
      <div className='sh-rule mt-3 h-px w-full origin-left bg-line' />
      <h2 className='sh-title display mt-8 text-[13vw] md:text-[8vw] 2xl:text-[120px]'>{children}</h2>
    </div>
  );
}
