import { ArrowUpRight } from 'lucide-react';
import { ANY_URL } from '../lib/links';

const facts = [
  { label: 'Role', value: 'Founder and software engineer' },
  { label: 'Since', value: '2019' },
  { label: 'Based', value: 'New York' },
];

const AnyFeature = () => (
  <section className="feature-section" id="any" aria-labelledby="any-heading">
    <div className="feature-heading">
      <div>
        <p className="feature-kicker">Since 2019</p>
        <h2 id="any-heading">ANY, a marketplace<br />I <em>founded.</em></h2>
      </div>
      <p className="feature-intro">
        ANY is an online clothing marketplace I founded. I&apos;ve been building it since 2019, longer than anything else on this page.
      </p>
    </div>

    <div className="feature-card any-card">
      {/* The name set large in the site's own type. It is not the brand's logo. */}
      <div className="any-wordmark" aria-hidden="true">ANY</div>
      <div className="any-side">
        <dl className="any-facts">
          {facts.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <a href={ANY_URL} target="_blank" rel="noreferrer" className="button button-primary">Visit any.clothing <ArrowUpRight size={16} /></a>
      </div>
    </div>
  </section>
);

export default AnyFeature;
