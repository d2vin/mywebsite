import type { NextPage } from 'next';
import Head from 'next/head';
import Masthead from '../components/masthead';
import PocketPaper from '../components/pocket-paper';
import Layout from '../components/layout';
import OpenVoteFeature from '../components/openvote-feature';
import DowntownYogurt from '../components/downtown-yogurt';
import LetterheadFeature from '../components/letterhead-feature';
import AnyFeature from '../components/any-feature';
import Works from '../components/experience';
import GithubActivity from '../components/github-activity';
import { getGithubActivity, type GithubActivity as GithubActivityData } from '../lib/github';

const title = 'Devin Minnihan — Software Engineer & Designer';
const description = 'The portfolio of Devin Minnihan, a Brooklyn-based software engineer and designer. He built OpenVote, a free app that puts votes in Congress into plain English, and plans to print it as a pocket newspaper in a neighborhood bookshop.';

const Home: NextPage<{ githubActivity: GithubActivityData | null }> = ({ githubActivity }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
      </Head>
      <Layout>
        <Masthead />
        <PocketPaper />
        <OpenVoteFeature />
        <DowntownYogurt />
        <LetterheadFeature />
        <AnyFeature />
        <GithubActivity activity={githubActivity} />
        <Works />
      </Layout>
    </>
  );
};

export default Home;

export async function getStaticProps() {
  return {
    props: { githubActivity: await getGithubActivity() },
    revalidate: 3600,
  };
}
