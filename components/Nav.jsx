import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { PROFILE } from '../constants/data';
import useLocalTime from '../lib/useLocalTime';
import { scrollToTarget } from './SmoothScroll';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav({ ready }) {
  const root = useRef(null);
  const [open, setOpen] = useState(false);
  const time = useLocalTime(PROFILE.timezone);

  useGSAP(
    () => {
      if (!ready) return;
      gsap.from('.nav-item', { yPercent: -120, opacity: 0, duration: 1, stagger: 0.06, ease: 'expo.out', delay: 0.6 });
    },
    { scope: root, dependencies: [ready] }
  );

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(href);
  };

  return (
    <header ref={root} className='fixed inset-x-0 top-0 z-50 mix-blend-difference'>
      <nav className='container-x flex items-center justify-between py-5'>
        <a href='#top' onClick={(e) => go(e, '#top')} className='nav-item text-sm font-medium tracking-tight'>
          Suchit Rawat<sup className='ml-0.5 text-[10px] text-mute'>©</sup>
        </a>

        <div className='nav-item hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mute md:flex'>
          <span className='relative flex h-2 w-2'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60' />
            <span className='relative inline-flex h-2 w-2 rounded-full bg-signal' />
          </span>
          {PROFILE.availability} · {time} IST
        </div>

        <ul className='hidden items-center gap-8 md:flex'>
          {LINKS.map((l) => (
            <li key={l.href} className='nav-item'>
              <a href={l.href} onClick={(e) => go(e, l.href)} className='group relative text-sm'>
                {l.label}
                <span className='absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-paper transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100' />
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className='nav-item relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden'>
          <span className={`h-px w-6 bg-paper transition-transform duration-500 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-paper transition-transform duration-500 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>
      </nav>

      <div
        className={`fixed inset-0 flex flex-col justify-end bg-ink px-5 pb-10 transition-[clip-path] duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] md:hidden ${
          open ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)]'
        }`}>
        <ul className='space-y-1'>
          {LINKS.map((l, i) => (
            <li key={l.href} className='overflow-hidden'>
              <a
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className={`display block text-[16vw] transition-transform duration-700 ease-out ${open ? 'translate-y-0' : 'translate-y-full'}`}
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : '0ms' }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className='label mt-10 flex justify-between'>
          <span>{PROFILE.location}</span>
          <span>{time} IST</span>
        </div>
      </div>
    </header>
  );
}
