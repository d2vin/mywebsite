import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import PaperSample from './paper-issue';
import shopPhoto from '../public/work/bookshop/shop.jpg';

const steps = [
  { title: 'Come in', text: 'Vintage clothes, used books, cheap coffee.' },
  { title: 'Name a topic', text: 'Whatever you care about, in whatever language.' },
  { title: 'Read your reps', text: 'How they voted, with a source on every item.' },
  { title: 'Pass it on', text: 'Circle a vote. Ask a neighbor what they think.' },
];

const PocketPaper = () => (
  <section className="feature-section feature-section--lead paper-section" id="david-prize" aria-labelledby="paper-headline">
    {/* One of the site's cards, laid out as an open paper. */}
    <div className="feature-card paper">
      <div className="paper-spread">
        {/* Front page: the pitch. */}
        <article className="paper-page paper-front">
          <p className="paper-folio"><span>Vol. 1 · No. 1</span><span>Brooklyn, N.Y.</span><span className="paper-price">Free</span></p>
          <p className="paper-masthead">The Pocket Paper</p>
          <p className="feature-kicker paper-kicker">My David Prize submission</p>
          <h2 id="paper-headline">Congress,<br />on <em>paper.</em></h2>
          <p className="paper-deck">
            <span className="paper-dateline">Brooklyn —</span> A neighborhood bookshop that prints you a pocket newspaper of how your representatives voted, in your language.
          </p>
          {/* A picture of the shop, as a paper would run one, and the way into it. */}
          <figure className="paper-photo">
            <Link href="/bookshop">
              <a aria-label="Walk round the bookshop in 3D">
                <Image src={shopPhoto} layout="responsive" alt="The bookshop drawn in 3D: shelves of used books, a table of stacks on a red rug, a small stage, a counter with a printer and a coffee machine, and a rail of vintage clothes." sizes="(max-width: 980px) 100vw, 520px" placeholder="blur" />
              </a>
            </Link>
            <figcaption>
              <span>The shop, in 3D. <Link href="/bookshop"><a>Walk round it and print a <span className="nowrap">paper <ArrowUpRight size={11} /></span></a></Link></span>
              <span className="paper-credit">Render: D. Minnihan</span>
            </figcaption>
          </figure>
          {/* Where a paper comes from, in three steps. */}
          <ol className="paper-made" aria-label="How a paper gets made">
            <li><b>600+ votes</b><span>in OpenVote, in plain English</span></li>
            <li><b>Your order</b><span>a topic, your reps, your language</span></li>
            <li><b>One paper</b><span>printed at the counter</span></li>
          </ol>
          <div className="paper-jumps">
            <span>By Devin Minnihan</span>
            <a href="#plan">Continued on page 2 <ArrowDown size={12} /></a>
          </div>
        </article>

        {/* Inside page: a sample issue, reprinted whenever the order slip changes. */}
        <div className="paper-page paper-inside">
          <PaperSample />
        </div>
      </div>

      {/* Page two: how the shop works, and what the prize pays for. */}
      <div className="paper-page paper-plan" id="plan">
        <p className="paper-folio"><span>Page 2</span><span>How it works</span></p>
        <ol className="paper-steps">
          {steps.map(({ title, text }, index) => (
            <li key={title}>
              <span aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className="paper-prize">
          <h3>With the prize</h3>
          <p>The shop opens, with a stage for author nights and a printer at the counter. A free kit lets libraries print the papers too.</p>
          <p>Next: community boards, school districts and the city budget.</p>
        </div>
        <Link href="/bookshop">
          <a className="paper-door">
            <span>Step inside</span>
            <b>Walk round the shop in 3D, and print a paper at the counter.</b>
            <ArrowUpRight size={18} />
          </a>
        </Link>
      </div>
    </div>
  </section>
);

export default PocketPaper;
