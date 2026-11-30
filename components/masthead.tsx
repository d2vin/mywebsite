import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';

// The short version of the page, each linking to the section that backs it up.
const highlights = [
  { href: '#openvote', label: 'OpenVote', lead: '600+ votes in Congress,', rest: 'retitled in plain English.' },
  { href: '#downtown-yogurt', label: 'Downtown Yogurt', lead: 'Logo and merch design,', rest: 'plus managing the pop-up.' },
  { href: '#letterhead', label: 'Letterhead', lead: 'Software engineer', rest: 'in email marketing since 2022.' },
  { href: '#any', label: 'ANY', lead: 'Contract software engineer', rest: 'for a clothing brand since 2019.' },
];

const Masthead = () => (
  <section className="hero">
    <div className="hero-copy">
      <a href="#openvote" className="hero-pill"><span /><Sparkles size={13} /> OpenVote is live on the App Store <ArrowDown size={12} /></a>
      <h1>I build digital<br />things with <em>feeling.</em></h1>
      <p className="hero-deck">
        I&apos;m Devin, a Brooklyn-based software engineer and Parsons-trained designer working where code and culture meet. I built OpenVote, a free app that puts votes in Congress into plain English.
      </p>
      <div className="hero-actions">
        <a href="#openvote" className="button button-primary">Explore my work <ArrowDown size={16} /></a>
        <Link href="/contact"><a className="button button-ghost">Start a conversation <ArrowUpRight size={16} /></a></Link>
      </div>
    </div>

    <div className="portrait-wrap">
      <div className="portrait-glow" />
      <div className="portrait-frame">
        <Image src="/me.jpg" layout="fill" objectFit="cover" objectPosition="center 30%" alt="Devin Minnihan" priority />
        <div className="portrait-shade" />
        <div className="portrait-label"><span>Creative technologist</span><span>NYC / EST</span></div>
      </div>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
    </div>

    <ul className="hero-highlights" aria-label="Highlights">
      {highlights.map(({ href, label, lead, rest }) => (
        <li key={href}>
          <a href={href} className="highlight">
            <span className="highlight-label">{label}</span>
            <span className="highlight-arrow"><ArrowDown size={13} /></span>
            <span className="highlight-text"><b>{lead}</b> {rest}</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Masthead;
