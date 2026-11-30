import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang='en'>
      <Head>
        <meta name='theme-color' content='#000000' />
        <meta name='description' content='Suchit Rawat — Shopify developer and Next.js & WordPress engineer. Custom Liquid themes, WooCommerce stores and headless sites. Creator of the Krevia themes.' />
        <meta property='og:title' content='Suchit Rawat — Shopify Developer · Next.js & WordPress Engineer' />
        <meta property='og:description' content='Custom Shopify themes, WooCommerce stores and headless Next.js sites for agencies and direct clients.' />
        <meta property='og:image' content='/images/profile-portrait.jpg' />
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='' />
        <link
          href='https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap'
          rel='stylesheet'
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
