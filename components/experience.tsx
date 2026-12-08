import ExperienceLink from './experience-link';
import { homepageRoles } from '../lib/work';

const Experience = () => (
  <section className="work-section" id="work">
    <div className="section-heading">
      <p>Selected experience</p>
      <h2>Where I&apos;ve<br /><em>worked.</em></h2>
      <span>Jobs, contracts, internships, and projects of my own.</span>
    </div>
    <div className="work-list">
      {homepageRoles.map(([company, position, location, yearFrom, yearTo, link, webLink, note], index) => (
        <ExperienceLink key={company} {...{ company, position, location, yearFrom, yearTo, link, webLink: webLink || undefined, note, index }} />
      ))}
    </div>
  </section>
);

export default Experience;
