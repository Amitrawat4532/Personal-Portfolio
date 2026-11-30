import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { EXPERIENCE } from '../constants/data';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray('.xp-row').forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 85%' } });
        tl.from(row.querySelector('.xp-rule'), { scaleX: 0, duration: 1.4, ease: 'expo.inOut' }).from(
          row.querySelectorAll('.xp-fade'),
          { y: 30, opacity: 0, duration: 1, stagger: 0.06, ease: 'expo.out' },
          0.3,
        );
      });
    },
    { scope: root },
  );

  return (
    <section id='experience' ref={root} className='container-x py-28 md:py-40'>
      <SectionHeading index='05' kicker='Career'>
        Experience
      </SectionHeading>

      <ol className='mt-14'>
        {EXPERIENCE.map((x) => {
          const Row = x.url ? 'a' : 'div';
          const link = x.url ? { href: x.url, target: '_blank', rel: 'noreferrer', 'data-cursor': 'Visit' } : {};
          return (
            <li key={x.company} className='xp-row group relative'>
              <div className='xp-rule h-px w-full origin-left bg-line' />
              <Row {...link} className='relative grid gap-3 py-8 md:grid-cols-12 md:gap-6 md:py-10'>
                <span className='absolute inset-0 origin-bottom scale-y-0 bg-paper transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.18,1)] group-hover:scale-y-100' />
                <span className='xp-fade label relative transition-colors duration-500 group-hover:text-ink md:col-span-3 md:pl-3 md:pt-3'>
                  {x.period}
                </span>
                <span className='xp-fade relative md:col-span-4'>
                  <span className='block text-3xl font-medium tracking-tight transition-colors duration-500 group-hover:text-ink md:text-5xl'>
                    {x.company}
                  </span>
                  <span className='mt-1 block font-serif text-xl italic text-mute transition-colors duration-500 group-hover:text-ink/60'>
                    {x.role}
                  </span>
                </span>
                <span className='xp-fade relative max-w-md text-mute transition-colors duration-500 group-hover:text-ink/80 md:col-span-4 md:pt-3'>
                  {x.desc}
                </span>
                <span className='xp-fade label relative transition-colors duration-500 group-hover:text-ink md:col-span-1 md:pr-3 md:pt-3 md:text-right'>
                  {x.location}
                </span>
              </Row>
            </li>
          );
        })}
        <li className='h-px w-full bg-line' />
      </ol>
    </section>
  );
}
