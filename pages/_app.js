import '../styles/globals.css';
import Head from 'next/head';
import SmoothScroll from '../components/SmoothScroll';
import Cursor from '../components/Cursor';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Suchit Rawat — Shopify, Next.js & WordPress Developer</title>
        <meta name='viewport' content='width=device-width, initial-scale=1' />
      </Head>
      <SmoothScroll>
        <Component {...pageProps} />
      </SmoothScroll>
      <Cursor />
      <div className='grain' aria-hidden='true' />
    </>
  );
}
