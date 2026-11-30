import ExperienceLink from './experience-link';
import { OPENVOTE_APP_STORE_URL, OPENVOTE_WEB_URL } from '../lib/openvote';
import { ANY_URL, DOWNTOWN_YOGURT_URL, LETTERHEAD_URL } from '../lib/links';

const roles: string[][] = [
  ['OpenVote', 'iOS App — Congress Made Clear', 'New York', '2022', 'Present', OPENVOTE_APP_STORE_URL, OPENVOTE_WEB_URL],
  ['Letterhead', 'Software Engineer', 'New York', '2022', 'Present', LETTERHEAD_URL, '', 'Sign up today to grow your newsletter'],
  ['Lectrium', 'Frontend Software Developer', 'New York', '2022', '2023', 'https://lectrium.io'],
  ['Reign Ventures', 'Contract Software Engineer', 'New York', '2024', 'Present', 'https://www.reignvc.com/'],
  ['C2 Ventures', 'Research Intern', 'Remote', '2022', '2023', 'https://www.c2ventures.co/'],
  ['Maximal Asset Management', 'Contract Software Engineer', 'New York', '2024', 'Present', 'https://www.maximalam.com/'],
  ['Teleportium', 'Contract Software Engineer', 'New York', '2023', 'Present', 'https://www.teleportium.us/'],
  ['ANY', 'Founder & Software Engineer', 'New York', '2019', 'Present', ANY_URL],
  ['Downtown Yogurt', 'Logo & Merch Designer, Pop-up Manager', 'New York', '', '', DOWNTOWN_YOGURT_URL],
  ['Kaigan', 'Contract Software Engineer', 'New York', '2026', 'Present', 'https://kaigan.online/'],
  ['Bedlam', 'Contract Software Engineer', 'New York', '2025', 'Present', 'https://bedlamtokyo-c9b429e60a74fa729d53.o2.myshopify.dev/product-wall'],
  ['Digital Gallery', 'Freelance Software Engineer', 'New York', '2024', 'Present', 'https://kaito-mu.vercel.app/'],
  ['Baek Industries', 'Contract Software Engineer', 'New York', '2025', 'Present', 'https://baekindustries.com/'],
];

const Experience = () => (
  <section className="work-section" id="work">
    <div className="section-heading">
      <p>Selected experience</p>
      <h2>Places I&apos;ve made<br />an <em>impact.</em></h2>
      <span>Engineering, design systems, creative development, and zero-to-one product work.</span>
    </div>
    <div className="work-list">
      {roles.map(([company, position, location, yearFrom, yearTo, link, webLink, note], index) => (
        <ExperienceLink key={company} {...{ company, position, location, yearFrom, yearTo, link, webLink: webLink || undefined, note, index }} />
      ))}
    </div>
  </section>
);

export default Experience;
