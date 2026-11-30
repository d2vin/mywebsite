import { ArrowUpRight } from 'lucide-react';
import { ANY_URL } from '../lib/links';

const facts = [
  { label: 'Role', value: 'Contract software engineer' },
  { label: 'Since', value: '2019' },
  { label: 'Based', value: 'New York' },
];

const AnyFeature = () => (
  <section className="feature-section" id="any" aria-labelledby="any-heading">
    <div className="feature-heading">
      <div>
        <p className="feature-kicker">Longest-running client</p>
        <h2 id="any-heading">ANY,<br />since <em>2019.</em></h2>
      </div>
      <p className="feature-intro">
        ANY is a clothing brand I&apos;ve worked with as a contract software engineer since 2019, longer than anything else on this page.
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
