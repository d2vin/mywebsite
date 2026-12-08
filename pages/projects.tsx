import type { NextPage } from 'next';
import Head from 'next/head';
import Layout from '../components/layout';
import ExperienceLink from '../components/experience-link';
import ProjectRow from '../components/project-row';
import { allRoles, vercelProjects } from '../lib/work';

// Nothing on the site links here, and search engines are asked not to index it.
const Projects: NextPage = () => (
  <>
    <Head>
      <title>Projects — Devin Minnihan</title>
      <meta name="robots" content="noindex, nofollow" />
    </Head>
    <Layout>
      <section className="page-section">
        <span className="page-eyebrow">Projects</span>
        <h1 className="page-title">Everything I&apos;ve<br />worked on.</h1>
        <div className="work-list">
          {allRoles.map(([company, position, location, yearFrom, yearTo, link, webLink, note], index) => (
            <ExperienceLink key={company} {...{ company, position, location, yearFrom, yearTo, link, webLink: webLink || undefined, note, index }} />
          ))}
        </div>
      </section>
      <section className="page-section page-section--follow">
        <span className="page-eyebrow">On Vercel</span>
        <h2 className="page-title page-title--small">Every site I&apos;ve deployed.</h2>
        <div className="work-list">
          {vercelProjects.map((project, index) => <ProjectRow key={project.name} {...project} index={index} />)}
        </div>
      </section>
    </Layout>
  </>
);

export default Projects;
