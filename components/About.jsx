import { useRef } from 'react';
import Image from 'next/image';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { PROFILE, EDUCATION, SKILLS } from '../constants/data';
import useLocalTime from '../lib/useLocalTime';

export default function About() {
  const root = useRef(null);
  const time = useLocalTime(PROFILE.timezone);

  useGSAP(
    () => {
      const split = SplitText.create('.about-copy', { type: 'words' });
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.about-copy', start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      );
      gsap.fromTo(
        '.about-img img',
        { yPercent: -12, scale: 1.15 },
        { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.about-img', start: 'top bottom', end: 'bottom top', scrub: true } }
      );
      gsap.from('.about-row', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.about-meta', start: 'top 85%' },
      });
      return () => split.revert();
    },
    { scope: root }
  );

  const facts = [
    ['Based in', `${PROFILE.location} · ${PROFILE.workMode}`],
    ['Local time', `${time} IST`],
    ['Focus', 'Shopify · WordPress · Next.js'],
    ['Languages', 'Hindi, English'],
  ];

  return (
    <section id='about' ref={root} className='container-x py-28 md:py-40'>
      <div className='label mb-10 flex justify-between'>
        <span>(03)</span>
        <span>About</span>
      </div>

      <p className='about-copy max-w-6xl text-[8vw] font-medium leading-[1.05] tracking-tight md:text-[4.6vw] 2xl:text-[68px]'>
        {PROFILE.about}
      </p>

      <div className='mt-20 grid gap-10 md:mt-32 md:grid-cols-12'>
        <div className='about-img relative aspect-[4/5] overflow-hidden rounded-sm bg-graphite md:col-span-5'>
          <Image
            src={PROFILE.photoFull}
            alt={`${PROFILE.firstName} ${PROFILE.lastName}`}
            fill
            sizes='(min-width: 768px) 40vw, 100vw'
            className='object-cover object-center grayscale transition-[filter] duration-700 hover:grayscale-0'
          />
        </div>

        <div className='about-meta flex flex-col justify-end md:col-span-6 md:col-start-7'>
          <dl>
            {facts.map(([k, v]) => (
              <div key={k} className='about-row flex justify-between gap-6 border-t border-line py-5'>
                <dt className='label'>{k}</dt>
                <dd className='text-right text-lg'>{v}</dd>
              </div>
            ))}
          </dl>

          <h3 className='label about-row mt-12'>Skills</h3>
          <dl className='mt-4'>
            {SKILLS.map((s) => (
              <div key={s.group} className='about-row grid gap-1 border-t border-line py-4 sm:grid-cols-[140px_1fr] sm:gap-6'>
                <dt className='text-paper'>{s.group}</dt>
                <dd className='text-mute'>{s.items}</dd>
              </div>
            ))}
          </dl>

          <h3 className='label about-row mt-12'>Education</h3>
          <ul className='mt-4'>
            {EDUCATION.map((e) => (
              <li key={e.school} className='about-row grid grid-cols-[1fr_auto] gap-x-6 border-t border-line py-5'>
                <span className='text-lg'>{e.degree}</span>
                <span className='label self-center'>{e.period}</span>
                <span className='text-mute'>{e.school}</span>
              </li>
            ))}
          </ul>

          <a
            href={PROFILE.resume}
            target='_blank'
            rel='noreferrer'
            data-cursor='PDF'
            className='about-row group mt-10 inline-flex items-center gap-3 self-start rounded-full border border-line px-6 py-3 text-sm transition-colors duration-300 hover:bg-paper hover:text-ink'>
            Download résumé
            <span className='transition-transform duration-300 group-hover:translate-y-0.5'>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
