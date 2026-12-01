import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import PaperIssue from './paper-issue';

const steps = [
  { title: 'Come in', text: 'For the vintage clothes, used books and cheap coffee.' },
  { title: 'Name a topic', text: 'Housing, tariffs, whatever you care about. We print your pocket newspaper on the spot.' },
  { title: 'Read your reps', text: 'The latest votes and how your representatives voted, in your language. Every item cites the official record. No pundits.' },
  { title: 'Pass it on', text: 'Circle a vote and ask a neighbor what they think. Once a month a writer reads, then everyone goes through the latest votes over coffee.' },
];

const PocketPaper = () => {
  return (
    <section className="feature-section feature-section--lead paper-section" id="david-prize" aria-labelledby="paper-headline">
      {/* One of the site's cards, laid out as an open paper. */}
      <div className="feature-card paper">
        <div className="paper-spread">
          {/* Front page: the pitch. */}
          <article className="paper-page paper-front">
            <p className="paper-folio"><span>Vol. 1 · No. 1</span><span>Brooklyn, N.Y.</span></p>
            <p className="paper-masthead">The Pocket Paper</p>
            <p className="feature-kicker paper-kicker">My David Prize submission</p>
            <h2 id="paper-headline">Congress,<br />on <em>paper.</em></h2>
            <p className="paper-deck">
              A neighborhood bookshop in Brooklyn where you drop in for vintage clothes, used books and cheap coffee, pick up a custom pocket newspaper of how your representatives voted, in your language, and talk it over with a neighbor.
            </p>
            <div className="paper-columns">
              <p>
                Since 2022 I&apos;ve been building OpenVote, a free app and website that gives votes in Congress plain-English titles linked to the official record. The bookshop takes it offline.
              </p>
              <p>
                A paper gets passed around in a way an app doesn&apos;t. Someone circles a vote and asks the person next to them what they think.
              </p>
            </div>
            {/* Where a paper comes from, in three steps. */}
            <ol className="paper-made" aria-label="How a paper gets made">
              <li><b>600+ votes</b><span>in OpenVote, in plain English</span></li>
              <li><b>Your order</b><span>a topic, your reps, your language</span></li>
              <li><b>One paper</b><span>printed at the counter</span></li>
            </ol>
            <div className="paper-jumps">
              <span>By Devin Minnihan</span>
              <a href="#plan">How it works <ArrowDown size={12} /></a>
              <Link href="/bookshop"><a>Walk the shop <ArrowUpRight size={12} /></a></Link>
            </div>
          </article>

          {/* Inside page: a sample issue, reprinted whenever the order slip changes. */}
          <div className="paper-page paper-inside">
            <PaperIssue />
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
            <p>
              The shop opens: used books on the shelves, a small stage for author nights and a printer behind the counter. A free kit lets any library print the papers too.
            </p>
            <p>
              Congress comes first because OpenVote already covers it. Later the same paper could follow your community board, your school district and the city budget.
            </p>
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
};

export default PocketPaper;
