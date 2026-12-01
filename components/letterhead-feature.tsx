import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LETTERHEAD_URL } from '../lib/links';
import letterheadLogo from '../public/work/letterhead/logo.png';

// One feature's path through the product, front to back. Each step links to the note written about it.
const steps = [
  { title: 'Interfaces', tech: 'Vue · Tailwind', text: 'Reusable publisher interfaces, built to hold up with real content.', href: '/posts/letterhead-vue-components' },
  { title: 'APIs', tech: 'Nuxt · Laravel', text: 'Endpoints that connect the Nuxt app to its Laravel backend.', href: '/posts/letterhead-nuxt-full-stack' },
  { title: 'Background jobs', tech: 'Queues · Batches', text: 'Heavy work moved out of the request and into queues, jobs and batches.', href: '/posts/letterhead-queues-jobs-batches' },
  { title: 'Data', tech: 'Laravel · MySQL', text: 'Data flows that validate input and keep invalid states out of the database.', href: '/posts/letterhead-mysql-data-handling' },
];

const LetterheadFeature = () => (
  <section className="feature-section feature-section--letterhead" id="letterhead" aria-labelledby="letterhead-heading">
    <div className="feature-heading">
      <div>
        {/* Letterhead's logo, as a badge that links to the company. */}
        <a href={LETTERHEAD_URL} target="_blank" rel="noreferrer" className="brand-badge">
          <span className="brand-badge-logo"><Image src={letterheadLogo} alt="" width={40} height={40} /></span>
          <span className="brand-badge-text">
            <span className="brand-badge-name">Day job at Letterhead</span>
            <span className="brand-badge-url">tryletterhead.com <ArrowUpRight size={11} /></span>
          </span>
        </a>
        <h2 id="letterhead-heading">Getting the<br />word <em>out.</em></h2>
      </div>
      <p className="feature-intro">
        I&apos;m a software engineer at Letterhead, an email marketing platform for large-scale newsletter publishers. Since 2022 I&apos;ve worked across the stack there, from the screens publishers use to the jobs that run behind them.
      </p>
    </div>

    <div className="feature-card">
      <div className="retitle-meta stack-head"><span>One feature, front to back</span><span>From my notes on the work</span></div>
      <ol className="stack-flow">
        {steps.map(({ title, tech, text, href }, index) => (
          <li key={href}>
            <Link href={href}>
              <a className="stack-step">
                <span className="stack-step-top"><span>{String(index + 1).padStart(2, '0')}</span><span>{tech}</span></span>
                <strong>{title}</strong>
                <span className="stack-step-text">{text}</span>
                <span className="stack-step-more">Read the note <ArrowUpRight size={13} /></span>
              </a>
            </Link>
            {index < steps.length - 1 && <span className="stack-arrow" aria-hidden="true"><ArrowRight size={14} /></span>}
          </li>
        ))}
      </ol>
      <div className="feature-foot">
        <p>Sign up today to grow your newsletter.</p>
        <a href={LETTERHEAD_URL} target="_blank" rel="noreferrer" className="button button-primary">Visit Letterhead <ArrowUpRight size={16} /></a>
      </div>
    </div>
  </section>
);

export default LetterheadFeature;
