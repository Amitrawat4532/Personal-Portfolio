import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { PRODUCTS, MORE_PRODUCTS } from '../constants/data';
import SectionHeading from './SectionHeading';

export default function Products() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.from('.pr-card', {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.pr-grid', start: 'top 85%' },
      });
    },
    { scope: root }
  );

  return (
    <section id='products' ref={root} className='container-x pt-28 md:pt-40'>
      <SectionHeading index='02' kicker='Products I built — Kreatrs Media'>
        Own <span className='font-serif font-normal italic'>products</span>
      </SectionHeading>

      <div className='pr-grid mt-14 grid gap-4 lg:grid-cols-3'>
        {PRODUCTS.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target='_blank'
            rel='noreferrer'
            data-cursor='Open'
            className='pr-card group relative flex flex-col overflow-hidden rounded-sm border border-line bg-coal p-7 transition-colors duration-500 hover:border-paper/40 md:p-8'>
            <div className='flex items-center justify-between'>
              <span className='label'>{p.kind}</span>
              <span className='label flex items-center gap-2'>
                <span className={`h-1.5 w-1.5 rounded-full ${p.status === 'Live' ? 'bg-signal' : 'bg-paper/50'}`} />
                {p.status}
              </span>
            </div>
            <h3 className='display mt-14 text-6xl md:text-7xl'>
              {p.name}
              <span className='ml-2 inline-block align-top text-2xl text-mute transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper'>
                ↗
              </span>
            </h3>
            <p className='mt-4 max-w-sm text-mute'>{p.desc}</p>
            <ul className='mt-8 space-y-2 border-t border-line pt-6'>
              {p.points.map((pt) => (
                <li key={pt} className='flex gap-3 text-sm'>
                  <span className='text-mute'>—</span>
                  {pt}
                </li>
              ))}
            </ul>
          </a>
        ))}
      </div>

      <p className='label mt-6'>
        Also: {MORE_PRODUCTS.join(' · ')} —{' '}
        <a href='https://kreatrs.com/products' target='_blank' rel='noreferrer' className='text-paper underline underline-offset-4'>
          kreatrs.com/products
        </a>
      </p>
    </section>
  );
}
