import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '../lib/gsap';
import { PROJECTS } from '../constants/data';
import SectionHeading from './SectionHeading';
import ProjectIndex from './ProjectIndex';

const FEATURED = PROJECTS.filter((p) => p.featured);

export default function Work() {
  const root = useRef(null);
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  // Mobile carousel: which card is in view, and whether we've reached the end.
  const onTrackScroll = useCallback(() => {
    const el = track.current;
    if (!el || window.innerWidth >= 1024) return;
    const card = el.querySelector('.work-card');
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0);
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    setAtEnd(end);
    setActive(end ? FEATURED.length - 1 : Math.round(el.scrollLeft / step));
  }, []);

  const goTo = (i) => {
    const el = track.current;
    const card = el.querySelectorAll('.work-card')[Math.max(0, Math.min(FEATURED.length - 1, i))];
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: 'smooth' });
  };

  useEffect(() => {
    window.addEventListener('resize', onTrackScroll);
    return () => window.removeEventListener('resize', onTrackScroll);
  }, [onTrackScroll]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the gallery and scrub it sideways.
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current.querySelector('.work-track');
        const distance = () => track.scrollWidth - window.innerWidth;

        const scroll = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const n = Math.min(FEATURED.length, Math.floor(self.progress * FEATURED.length) + 1);
              const el = root.current?.querySelector('.work-count');
              if (el) el.textContent = String(n).padStart(2, '0');
              gsap.set('.work-progress', { scaleX: self.progress });
            },
          },
        });

        gsap.utils.toArray('.work-card').forEach((card) => {
          gsap.fromTo(
            card.querySelector('img'),
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: 'none',
              scrollTrigger: { trigger: card, containerAnimation: scroll, start: 'left right', end: 'right left', scrub: true },
            },
          );
        });
      });

      // Mobile: cards slide in, then the carousel nudges once to show it can be swiped.
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: track.current, start: 'top 80%', once: true } });
        tl.from('.work-card', { x: 80, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }).to(
          track.current,
          {
            scrollLeft: 90,
            duration: 0.6,
            ease: 'power2.inOut',
            yoyo: true,
            repeat: 1,
            onStart: () => (track.current.style.scrollSnapType = 'none'),
            onComplete: () => (track.current.style.scrollSnapType = ''),
          },
          '+=0.1',
        );
      });
    },
    { scope: root },
  );

  return (
    <section id='work' ref={root} className='pt-28 md:pt-40'>
      <SectionHeading index='01' kicker={`Selected work — ${FEATURED.length} of ${PROJECTS.length}`} className='container-x'>
        Selected <span className='font-serif font-normal italic'>work</span>
      </SectionHeading>

      <div className='work-pin relative mt-12 lg:mt-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden'>
        <div className='mb-5 flex items-center justify-between px-5 md:px-10 lg:hidden'>
          <span className='label flex items-center gap-2 text-paper'>
            Swipe to explore
            <span aria-hidden='true' className='swipe-hint inline-flex'>
              →
            </span>
          </span>
          <span className='label' aria-live='polite'>
            <span className='text-paper'>{String(active + 1).padStart(2, '0')}</span> / {String(FEATURED.length).padStart(2, '0')}
          </span>
        </div>

        <div className='relative'>
          <div
            ref={track}
            onScroll={onTrackScroll}
            aria-label='Selected projects'
            className='work-track no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 md:scroll-px-10 md:px-10 lg:w-max lg:snap-none lg:gap-8 lg:overflow-visible'>
            {FEATURED.map((p, i) => (
              <a
                key={p.name}
                href={p.url}
                target='_blank'
                rel='noreferrer'
                data-cursor='Visit'
                className='work-card group block w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[52vw] xl:w-[46vw]'>
                <div className='relative aspect-[16/10] overflow-hidden rounded-sm bg-graphite'>
                  <Image
                    src={p.image}
                    alt={`${p.name} website screenshot`}
                    fill
                    sizes='(min-width: 1024px) 52vw, 84vw'
                    className='scale-[1.18] object-cover object-top transition-[filter] duration-700 lg:brightness-[0.8] lg:grayscale lg:group-hover:brightness-100 lg:group-hover:grayscale-0'
                  />
                  <span className='label absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1.5 text-paper backdrop-blur'>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className='mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6'>
                  <div>
                    <h3 className='text-3xl font-medium tracking-tight md:text-4xl'>
                      {p.name}
                      <span className='ml-2 inline-block text-mute transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper'>
                        ↗
                      </span>
                    </h3>
                    <p className='mt-1 font-serif text-xl italic text-mute'>
                      {p.category} <span className='label not-italic'>· {p.region}</span>
                    </p>
                  </div>
                  <ul className='flex flex-wrap gap-2 sm:justify-end sm:pt-2'>
                    {p.tech.map((t) => (
                      <li key={t} className='label rounded-full border border-line px-3 py-1.5'>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
            <span aria-hidden='true' className='w-1 shrink-0 lg:hidden' />
          </div>
          <div
            aria-hidden='true'
            className={`pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent transition-opacity duration-500 lg:hidden ${
              atEnd ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </div>

        <div className='mt-8 flex items-center gap-4 px-5 md:px-10 lg:hidden'>
          <div className='flex flex-1 gap-1.5'>
            {FEATURED.map((p, i) => (
              <button
                key={p.name}
                onClick={() => goTo(i)}
                aria-label={`Show ${p.name}`}
                aria-current={active === i}
                className='group/dot flex-1 py-2'>
                <span
                  className={`block h-0.5 rounded-full transition-colors duration-500 ${active === i ? 'bg-paper' : 'bg-line group-hover/dot:bg-mute'}`}
                />
              </button>
            ))}
          </div>
          <button
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label='Previous project'
            className='flex h-11 w-11 items-center justify-center rounded-full border border-line transition-opacity disabled:opacity-30'>
            ←
          </button>
          <button
            onClick={() => goTo(active + 1)}
            disabled={atEnd}
            aria-label='Next project'
            className='flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-opacity disabled:opacity-30'>
            →
          </button>
        </div>

        <div className='container-x mt-10 hidden items-center gap-6 lg:flex'>
          <span className='label'>
            <span className='work-count text-paper'>01</span> / {String(FEATURED.length).padStart(2, '0')}
          </span>
          <div className='h-px flex-1 bg-line'>
            <div className='work-progress h-full origin-left scale-x-0 bg-paper' />
          </div>
          <span className='label'>Scroll to explore →</span>
        </div>
      </div>

      <ProjectIndex />
    </section>
  );
}
