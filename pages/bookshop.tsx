import type { NextPage } from 'next';
import Head from 'next/head';
import ShopRoom from '../components/shop-room';

const title = 'The Bookshop — Devin Minnihan';
const description = 'Walk round the neighborhood bookshop from my David Prize pitch: used books, vintage clothes, art, a small stage, and the printer that prints your pocket paper.';

// The room fills the window, so this page does without the site's usual nav and footer.
const Bookshop: NextPage = () => (
  <>
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
    </Head>
    <ShopRoom />
  </>
);

export default Bookshop;
