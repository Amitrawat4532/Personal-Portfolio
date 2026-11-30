import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { SERVICES } from '../constants/data';
import SectionHeading from './SectionHeading';

function SpotlightCard({ index, service }) {
  const card = useRef(null);

  const onMove = (e) => {
    const r = card.current.getBoundingClientRect();
    card.current.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.current.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  return (
    <article
      ref={card}
      onPointerMove={onMove}
      className='svc-card group relative flex min-h-[420px] flex-col overflow-hidden rounded-sm border border-line bg-coal p-7 md:p-8'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100'
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgba(237,237,232,0.09), transparent 60%)' }}
      />
      <div className='relative flex items-start justify-between'>
        <span className='label'>{String(index + 1).padStart(2, '0')}</span>
        <span className='display text-[110px] leading-[0.7] text-paper/[0.06] transition-colors duration-500 group-hover:text-paper/15'>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className='relative mt-auto text-3xl font-medium tracking-tight md:text-4xl'>{service.title}</h3>
      <p className='relative mt-4 max-w-sm text-mute'>{service.desc}</p>
      <ul className='relative mt-8 flex flex-wrap gap-2'>
        {service.tags.map((t) => (
          <li key={t} className='label rounded-full border border-line px-3 py-1.5'>
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Services() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.from('.svc-card', {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.svc-grid', start: 'top 85%' },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className='container-x py-28 md:py-40'>
      <SectionHeading index='04' kicker='What I do'>
        Craft &amp; <span className='font-serif font-normal italic'>capability</span>
      </SectionHeading>
      <div className='svc-grid mt-14 grid gap-4 md:grid-cols-3'>
        {SERVICES.map((s, i) => (
          <SpotlightCard key={s.title} index={i} service={s} />
        ))}
      </div>
    </section>
  );
}
