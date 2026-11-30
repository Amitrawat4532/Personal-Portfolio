import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { PROFILE, STATS } from '../constants/data';
import { scrollToTarget } from './SmoothScroll';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false });

export default function Hero({ ready }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      const split = SplitText.create('.hero-name', { type: 'chars', mask: 'chars' });

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from(split.chars, { yPercent: 110, duration: 1.4, stagger: 0.035 })
        .fromTo('.hero-photo', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
        .from('.hero-photo img', { scale: 1.4, duration: 2 }, 0.1)
        .from('.hero-fade', { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.5);

      STATS.forEach((s, i) => {
        const counter = { v: 0 };
        tl.to(
          counter,
          {
            v: s.value,
            duration: 2,
            ease: 'power3.out',
            onUpdate: () => {
              const el = root.current?.querySelector(`[data-stat="${i}"]`);
              if (el) el.textContent = Math.round(counter.v);
            },
          },
          0.8
        );
      });

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.hero-name-wrap', {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('.hero-photo', {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('.hero-canvas', {
          opacity: 0,
          scale: 0.9,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
      });

      return () => split.revert();
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section id='top' ref={root} className='relative min-h-[100svh] overflow-hidden'>
      <div className='hero-canvas absolute inset-0'>
        <HeroCanvas ready={ready} />
      </div>
      <div className='pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent' />

      <div className={`container-x relative flex min-h-[100svh] flex-col pb-8 pt-28 md:pt-32 ${ready ? '' : 'invisible'}`}>
        <div className='hero-fade label flex flex-wrap justify-between gap-2'>
          <span>( Portfolio — {new Date().getFullYear()} )</span>
          <span>{PROFILE.role}</span>
        </div>

        <div className='relative mt-10 flex flex-1 flex-col justify-center gap-10 lg:mt-0 lg:flex-row lg:items-center lg:justify-between'>
          <h1 className='hero-name-wrap relative z-10'>
            <span className='sr-only'>
              {PROFILE.firstName} {PROFILE.lastName}, {PROFILE.role}
            </span>
            <span aria-hidden='true' className='hero-name display block text-[23vw] lg:text-[15.5vw] 2xl:text-[230px]'>
              {PROFILE.firstName}
            </span>
            <span aria-hidden='true' className='flex items-end gap-4 md:gap-6'>
              <span className='hero-fade mb-[2.2vw] hidden font-serif text-[3.2vw] italic leading-none text-mute md:block lg:text-[2.4vw] 2xl:text-[36px]'>
                {PROFILE.tagline[0]}
                <br />
                {PROFILE.tagline[1]}
              </span>
              <span className='hero-name display block text-[23vw] lg:text-[15.5vw] 2xl:text-[230px]'>{PROFILE.lastName}</span>
            </span>
          </h1>

          <figure
            data-cursor='Hello'
            className='hero-photo group relative aspect-[4/5] w-[62vw] self-end overflow-hidden rounded-sm bg-graphite sm:w-[44vw] lg:absolute lg:right-0 lg:top-1/2 lg:w-[22vw] lg:-translate-y-[45%] 2xl:w-[330px]'>
            <Image
              src={PROFILE.photo}
              alt={`Portrait of ${PROFILE.firstName} ${PROFILE.lastName}`}
              fill
              priority
              sizes='(min-width: 1024px) 22vw, 60vw'
              className='object-cover object-top grayscale transition-[filter] duration-700 group-hover:grayscale-0'
            />
            <figcaption className='label absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-ink/80 to-transparent p-3 text-paper'>
              <span>Dehradun</span>
              <span>30.3° N</span>
            </figcaption>
          </figure>
        </div>

        <div className='mt-10 grid gap-8 border-t border-line pt-6 md:grid-cols-12'>
          <p className='hero-fade max-w-md text-lg leading-snug text-paper/90 md:col-span-5 md:text-xl'>{PROFILE.intro}</p>
          <dl className='grid grid-cols-3 gap-4 md:col-span-5 md:col-start-7'>
            {STATS.map((s, i) => (
              <div key={s.label} className='hero-fade'>
                <dt className='label'>{s.label}</dt>
                <dd className='display mt-2 text-4xl md:text-5xl'>
                  <span data-stat={i}>0</span>
                  <span className='text-mute'>{s.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
          <button
            onClick={() => scrollToTarget('#work')}
            className='hero-fade label hidden items-end justify-end gap-2 text-paper md:col-span-1 md:col-start-12 md:flex'>
            Scroll
            <span className='inline-block animate-bounce'>↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
