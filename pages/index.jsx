import { useState } from 'react';
import Preloader from '../components/Preloader';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Work from '../components/Work';
import Products from '../components/Products';
import About from '../components/About';
import Services from '../components/Services';
import Experience from '../components/Experience';
import Contact from '../components/Contact';

export default function Home() {
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && (
        <Preloader
          onDone={() => {
            setReady(true);
            setLoading(false);
          }}
        />
      )}
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Work />
        <Products />
        <About />
        <Services />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
