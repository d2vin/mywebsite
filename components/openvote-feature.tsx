import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { OPENVOTE_APP_STORE_URL, OPENVOTE_WEB_URL } from '../lib/openvote';

const stats = [
  { value: '600+', label: 'votes retitled in plain English' },
  { value: '2022', label: 'the year I started building it, solo' },
  { value: 'Free', label: 'on iOS and the web' },
];

const OpenVoteFeature = () => (
  <section className="feature-section feature-section--lead" id="openvote" aria-labelledby="openvote-heading">
    <div className="feature-heading">
      <div>
        <p className="feature-kicker"><span className="live-dot" /> Featured project</p>
        <h2 id="openvote-heading">Congress,<br />made <em>clear.</em></h2>
      </div>
      <p className="feature-intro">
        OpenVote is a free app and website that gives roll-call votes in Congress plain-English titles, each linked to the official record. I&apos;ve been building it on my own since 2022 to make the public record simple.
      </p>
    </div>

    <div className="openvote-card">
      {/* One real vote, as the record titles it and as OpenVote does. */}
      <div className="retitle">
        <div className="retitle-side retitle-official">
          <div className="retitle-meta"><span>The official record</span><span>House roll call</span></div>
          <p>On Passage: H.R. 2102, Major Richard Star Act</p>
          <span className="retitle-arrow" aria-hidden="true"><ArrowRight size={17} /></span>
        </div>
        <div className="retitle-side retitle-plain">
          <div className="retitle-meta"><span>On OpenVote</span><span>Plain English</span></div>
          <p>Let combat-injured veterans collect full retirement and disability pay.</p>
        </div>
      </div>

      <div className="openvote-foot">
        <ul className="openvote-stats">
          {stats.map(({ value, label }) => (
            <li key={value}><strong>{value}</strong><span>{label}</span></li>
          ))}
        </ul>
        <div className="openvote-actions">
          <a href={OPENVOTE_APP_STORE_URL} target="_blank" rel="noreferrer" className="button button-primary">Download on the App Store <ArrowUpRight size={16} /></a>
          <a href={OPENVOTE_WEB_URL} target="_blank" rel="noreferrer" className="button button-ghost">Browse votes on the web <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </div>
  </section>
);

export default OpenVoteFeature;
