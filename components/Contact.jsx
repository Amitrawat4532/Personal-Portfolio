import { useRef, useState } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { PROFILE, SOCIALS } from '../constants/data';
import useLocalTime from '../lib/useLocalTime';
import Magnetic from './Magnetic';
import { scrollToTarget } from './SmoothScroll';

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  const time = useLocalTime(PROFILE.timezone);

  useGSAP(
    () => {
      const split = SplitText.create('.ct-title', { type: 'chars', mask: 'chars' });
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.025,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.ct-title', start: 'top 85%' },
      });
      gsap.from('.ct-fade', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.ct-actions', start: 'top 90%' },
      });
      return () => split.revert();
    },
    { scope: root }
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id='contact' ref={root} className='relative overflow-hidden border-t border-line'>
      <div className='container-x pb-8 pt-28 md:pt-40'>
        <div className='label flex justify-between'>
          <span>(06)</span>
          <span>Contact</span>
        </div>

        <h2 className='mt-10'>
          <span className='ct-title display block text-[15vw] lg:text-[11vw] 2xl:text-[170px]'>Let&apos;s build</span>
          <span className='ct-title block font-serif text-[15vw] italic leading-[0.95] tracking-tight text-mute lg:text-[11vw] 2xl:text-[170px]'>
            something great.
          </span>
        </h2>

        <div className='ct-actions mt-14 grid items-center gap-10 md:grid-cols-12'>
          <div className='ct-fade md:col-span-3'>
            <Magnetic>
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor='Write'
                className='flex h-40 w-40 items-center justify-center rounded-full bg-paper text-center text-sm font-medium text-ink transition-transform duration-500 hover:scale-105 md:h-48 md:w-48'>
                Get in touch ↗
              </a>
            </Magnetic>
          </div>

          <div className='md:col-span-9'>
            <button onClick={copy} className='ct-fade group block text-left' data-cursor={copied ? 'Copied' : 'Copy'}>
              <span className='label'>{copied ? 'Copied to clipboard ✓' : 'Email — click to copy'}</span>
              <span className='mt-2 block break-all text-3xl tracking-tight underline decoration-line decoration-1 underline-offset-8 transition-colors group-hover:decoration-paper md:text-5xl'>
                {PROFILE.email}
              </span>
            </button>
            <div className='ct-fade mt-8 flex flex-wrap gap-3'>
              {SOCIALS.map((s) => (
                <Magnetic key={s.label} strength={0.2}>
                  <a
                    href={s.href}
                    target='_blank'
                    rel='noreferrer'
                    className='block rounded-full border border-line px-6 py-3 text-sm transition-colors duration-300 hover:bg-paper hover:text-ink'>
                    {s.label} ↗
                  </a>
                </Magnetic>
              ))}
              <Magnetic strength={0.2}>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}
                  className='block rounded-full border border-line px-6 py-3 text-sm transition-colors duration-300 hover:bg-paper hover:text-ink'>
                  {PROFILE.phone}
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className='mt-28 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between'>
          <span className='label'>© {new Date().getFullYear()} {PROFILE.firstName} {PROFILE.lastName}</span>
          <span className='label'>
            {PROFILE.location} · {time} IST
          </span>
          <button onClick={() => scrollToTarget('#top')} className='label self-start text-paper md:self-auto'>
            Back to top ↑
          </button>
        </div>
      </div>

      <div aria-hidden='true' className='pointer-events-none select-none overflow-hidden'>
        <p className='display -mb-[3vw] whitespace-nowrap text-center text-[19.5vw] text-paper/[0.05]'>
          {PROFILE.firstName} {PROFILE.lastName}
        </p>
      </div>
    </footer>
  );
}
