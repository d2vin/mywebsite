import { OPENVOTE_APP_STORE_URL, OPENVOTE_WEB_URL } from './openvote';
import { ANY_URL, DOWNTOWN_YOGURT_URL, LETTERHEAD_URL } from './links';

/**
 * Every role, in display order: company, position, location, start year, end year, link, web link, note.
 * The homepage leaves out the ones in projectsOnly; the unlinked /projects page shows them all.
 */
export const allRoles: string[][] = [
  ['OpenVote', 'iOS App — Congress Made Clear', 'New York', '2022', 'Present', OPENVOTE_APP_STORE_URL, OPENVOTE_WEB_URL],
  ['Letterhead', 'Software Engineer', 'New York', '2022', 'Present', LETTERHEAD_URL, '', 'Sign up today to grow your newsletter'],
  ['Lectrium', 'Frontend Software Developer', 'New York', '2022', '2023', 'https://lectrium.io'],
  ['Reign Ventures', 'Contract Software Engineer', 'New York', '2024', 'Present', 'https://www.reignvc.com/'],
  ['C2 Ventures', 'Research Intern', 'Remote', '2022', '2023', 'https://www.c2ventures.co/'],
  ['Maximal Asset Management', 'Contract Software Engineer', 'New York', '2024', 'Present', 'https://www.maximalam.com/'],
  ['Teleportium', 'Contract Software Engineer', 'New York', '2023', 'Present', 'https://www.teleportium.us/'],
  ['ANY', 'Founder & Software Engineer', 'New York', '2019', 'Present', ANY_URL],
  ['Downtown Yogurt', 'Pop-up Manager, Merch & Logo Designer', 'New York', '', '', DOWNTOWN_YOGURT_URL],
  ['Kaigan', 'Contract Software Engineer', 'New York', '2026', 'Present', 'https://kaigan.online/'],
  ['Bedlam', 'Contract Software Engineer', 'New York', '2025', 'Present', 'https://bedlamtokyo-c9b429e60a74fa729d53.o2.myshopify.dev/product-wall'],
  ['Digital Gallery', 'Freelance Software Engineer', 'New York', '2024', 'Present', 'https://kaito-mu.vercel.app/'],
  ['Baek Industries', 'Contract Software Engineer', 'New York', '2025', 'Present', 'https://baekindustries.com/'],
];

const projectsOnly = new Set(['Kaigan', 'Digital Gallery', 'Baek Industries']);

export const homepageRoles = allRoles.filter(([company]) => !projectsOnly.has(company));

/** A Vercel project: its name, the address it's served at, and the vercel.app alias that also serves it, if any. */
export interface VercelProject { name: string; url: string; alsoAt?: string; }

export const vercelProjects: VercelProject[] = [
  { name: 'mywebsite', url: 'https://devinminn.com/' },
  { name: 'productive-app', url: 'https://openvote.dev/', alsoAt: 'https://productive-app-amber.vercel.app/' },
  { name: 'founder-360', url: 'https://founders.reignvc.com/', alsoAt: 'https://founder-360.vercel.app/' },
  { name: 'reign', url: 'https://www.reignvc.com/', alsoAt: 'https://reign-fawn.vercel.app/' },
  { name: 'maximal', url: 'https://www.maximalam.com/', alsoAt: 'https://maximal-five.vercel.app/' },
  { name: 'teleport', url: 'https://www.teleportium.us/', alsoAt: 'https://teleport-hazel.vercel.app/' },
  { name: 'scc', url: 'https://www.stopcapping.co/', alsoAt: 'https://scc-zeta.vercel.app/' },
  { name: 'gbcio', url: 'https://www.globalbc.io/', alsoAt: 'https://gbcio.vercel.app/' },
  { name: 'productivev1', url: 'https://www.productive.vote/' },
  { name: 'd2website', url: 'https://d2website-one.vercel.app/' },
  { name: 'kaito', url: 'https://kaito-mu.vercel.app/' },
  { name: 'd3', url: 'https://d3-rose.vercel.app/' },
  { name: 'couch-portfolio', url: 'https://couch-portfolio.vercel.app/' },
  { name: 'heartlake', url: 'https://heartlake.vercel.app/' },
  { name: 'teleportium', url: 'https://teleportium.vercel.app/' },
  { name: 'parsonsmag', url: 'https://parsonsmag.vercel.app/' },
];
