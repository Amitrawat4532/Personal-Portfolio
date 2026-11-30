import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { PROJECTS } from '../constants/data';

const FILTERS = ['All', 'Shopify', 'WordPress', 'Next.js'];

// Full project list with platform filters and a cursor-following preview on desktop.
export default function ProjectIndex() {
  const root = useRef(null);
  const preview = useRef(null);
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  const projects = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tech.some((t) => t.startsWith(filter)))),
    [filter]
  );

  useGSAP(
    () => {
      gsap.from('.pi-head', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%' },
      });
    },
    { scope: root }
  );

  // Re-animate rows whenever the filter changes.
  useGSAP(
    () => {
      gsap.fromTo('.pi-row', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.03, ease: 'expo.out' });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [filter] }
  );

  useEffect(() => {
    const el = preview.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    const move = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    gsap.to(preview.current, {
      scale: active === null ? 0 : 1,
      opacity: active === null ? 0 : 1,
      duration: 0.5,
      ease: 'expo.out',
    });
  }, [active]);

  return (
    <div ref={root} className='container-x pt-28 md:pt-40'>
      <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='pi-head label'>Index</p>
          <h3 className='pi-head display mt-3 text-5xl md:text-7xl'>
            All <span className='font-serif font-normal italic'>projects</span>
            <sup className='ml-2 align-top font-mono text-sm tracking-normal text-mute'>({PROJECTS.length})</sup>
          </h3>
        </div>
        <div className='pi-head flex flex-wrap gap-2' role='group' aria-label='Filter by platform'>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                filter === f ? 'border-paper bg-paper text-ink' : 'border-line hover:border-paper'
              }`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className='label mt-12 hidden grid-cols-12 gap-6 pb-4 md:grid'>
        <span className='col-span-1'>No.</span>
        <span className='col-span-4'>Project</span>
        <span className='col-span-3'>Type</span>
        <span className='col-span-2'>Platform</span>
        <span className='col-span-2 text-right'>Client</span>
      </div>

      <ul onPointerLeave={() => setActive(null)} className='pi-list mt-6 border-b border-line md:mt-0'>
        {projects.map((p, i) => (
          <li key={p.name} className='pi-row border-t border-line'>
            <a
              href={p.url}
              target='_blank'
              rel='noreferrer'
              data-cursor='Visit'
              onPointerEnter={() => setActive(PROJECTS.indexOf(p))}
              className='group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 py-6 transition-opacity duration-300 md:grid-cols-12 md:gap-6 md:py-7'>
              <span className='label md:col-span-1'>{String(i + 1).padStart(2, '0')}</span>
              <span className='text-2xl font-medium tracking-tight transition-transform duration-500 ease-out md:col-span-4 md:text-4xl md:group-hover:translate-x-3'>
                {p.name}
              </span>
              <span className='text-mute transition-colors group-hover:text-paper md:hidden'>↗</span>
              <span className='col-span-3 col-start-2 font-serif text-lg italic text-mute md:col-span-3 md:col-start-auto'>
                {p.category}
              </span>
              <span className='label col-span-3 col-start-2 md:col-span-2 md:col-start-auto'>{p.tech[0]}</span>
              <span className='label hidden items-center justify-end gap-3 md:col-span-2 md:flex'>
                {p.region}
                <span className='text-base text-mute transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper'>
                  ↗
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        aria-hidden='true'
        className='pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[16/10] w-[340px] overflow-hidden rounded-sm opacity-0 md:block'>
        {PROJECTS.map((p, i) => (
          <Image
            key={p.name}
            src={p.image}
            alt=''
            fill
            sizes='340px'
            className={`object-cover object-top transition-opacity duration-300 ${active === i ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
    </div>
  );
}
