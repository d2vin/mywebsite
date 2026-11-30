/**
 * The sample issue shown in the homepage's pocket newspaper.
 *
 * Every vote here is real and was copied from OpenVote's database on 2026-11-30:
 * the plain-English title, the official title, the tally, the source link and how
 * New York's members voted. The Spanish and Chinese headlines are sample
 * translations written for this page; OpenVote itself stores English only.
 */

export type Language = 'en' | 'es' | 'zh';
export type Topic = 'housing' | 'tariffs';
export type VoteCast = 'yea' | 'nay' | 'notVoting';

type Localized = Record<Language, string>;

export type PaperVote = {
  id: string;
  chamber: 'house' | 'senate';
  date: Localized;
  /** The title in the official record, which is published in English only. */
  official: string;
  headline: Localized;
  outcome: 'passed' | 'rejected';
  yea: number;
  nay: number;
  /** How the sample reader's own members voted: one representative, or both senators. */
  members: { name: string; vote: VoteCast }[];
  source: { label: string; url: string };
};

export const LANGUAGES: { id: Language; label: string; htmlLang: string }[] = [
  { id: 'en', label: 'English', htmlLang: 'en' },
  { id: 'es', label: 'Español', htmlLang: 'es' },
  { id: 'zh', label: '中文', htmlLang: 'zh-Hans' },
];

export const TOPICS: { id: Topic; name: Localized }[] = [
  { id: 'housing', name: { en: 'Housing', es: 'Vivienda', zh: '住房' } },
  { id: 'tariffs', name: { en: 'Tariffs', es: 'Aranceles', zh: '关税' } },
];

export const STRINGS: Record<Language, {
  paperOn: string;
  printedFor: string;
  house: string;
  senate: string;
  passed: string;
  rejected: string;
  representative: string;
  senators: string;
  votes: Record<VoteCast, string>;
  official: string;
  source: string;
  footer: string;
}> = {
  en: {
    paperOn: 'Your pocket paper on',
    printedFor: 'Printed for a reader in NY-8, Brooklyn',
    house: 'House',
    senate: 'Senate',
    passed: 'Passed',
    rejected: 'Rejected',
    representative: 'Your representative',
    senators: 'Your senators',
    votes: { yea: 'Yea', nay: 'Nay', notVoting: 'Not voting' },
    official: 'Official title',
    source: 'Source',
    footer: 'Every item cites the official record. No pundits.',
  },
  es: {
    paperOn: 'Tu periódico de bolsillo sobre',
    printedFor: 'Impreso para un lector del distrito NY-8, Brooklyn',
    house: 'Cámara',
    senate: 'Senado',
    passed: 'Aprobado',
    rejected: 'Rechazado',
    representative: 'Tu representante',
    senators: 'Tus senadores',
    votes: { yea: 'A favor', nay: 'En contra', notVoting: 'No votó' },
    official: 'Título oficial',
    source: 'Fuente',
    footer: 'Cada nota cita el registro oficial. Sin comentaristas.',
  },
  zh: {
    paperOn: '你的口袋报 · 本期主题',
    printedFor: '为纽约第8选区（布鲁克林）的读者印制',
    house: '众议院',
    senate: '参议院',
    passed: '通过',
    rejected: '未通过',
    representative: '你的众议员',
    senators: '你的参议员',
    votes: { yea: '赞成', nay: '反对', notVoting: '未投票' },
    official: '官方标题',
    source: '来源',
    footer: '每条都注明官方记录出处，没有评论员。',
  },
};

const senateSource = (vote: string) => ({
  label: `Senate vote ${Number(vote)}`,
  url: `https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_${vote}.htm`,
});
const houseSource = (rollCall: number) => ({
  label: `House roll call ${rollCall}`,
  url: `https://clerk.house.gov/Votes/2026${rollCall}`,
});

/** Three recent votes per topic. The first leads the page; the other two run as briefs. */
export const ISSUES: Record<Topic, PaperVote[]> = {
  housing: [
    {
      id: 'house-224',
      chamber: 'house',
      date: { en: 'June 23, 2026', es: '23 de junio de 2026', zh: '2026年6月23日' },
      official: 'On Motion to Suspend the Rules and Concur in Senate Adt to House Adt to Senate Adt: H.R. 6644',
      headline: {
        en: 'Give final approval to housing supply bill',
        es: 'Dar la aprobación final al proyecto de ley de oferta de vivienda',
        zh: '最终批准住房供应法案',
      },
      outcome: 'passed',
      yea: 358,
      nay: 32,
      members: [{ name: 'Jeffries', vote: 'yea' }],
      source: houseSource(224),
    },
    {
      id: 'senate-142',
      chamber: 'senate',
      date: { en: 'June 4, 2026', es: '4 de junio de 2026', zh: '2026年6月4日' },
      official: 'Motion to Waive All Applicable Budgetary Discipline Re: Hassan Amdt. No. 5535',
      headline: {
        en: 'Help build 7 million new homes',
        es: 'Ayudar a construir 7 millones de viviendas nuevas',
        zh: '帮助新建700万套住房',
      },
      outcome: 'rejected',
      yea: 46,
      nay: 52,
      members: [{ name: 'Schumer', vote: 'yea' }, { name: 'Gillibrand', vote: 'yea' }],
      source: senateSource('00142'),
    },
    {
      id: 'house-303',
      chamber: 'house',
      date: { en: 'Sept. 16, 2026', es: '16 de septiembre de 2026', zh: '2026年9月16日' },
      official: 'On Motion to Suspend the Rules and Pass, as Amended: H.R. 4646',
      headline: {
        en: 'Extend whistleblower protections to all HUD contracts',
        es: 'Extender las protecciones para denunciantes a todos los contratos de HUD',
        zh: '将举报人保护扩大到住房和城市发展部的所有合同',
      },
      outcome: 'passed',
      yea: 424,
      nay: 0,
      members: [{ name: 'Jeffries', vote: 'yea' }],
      source: houseSource(303),
    },
  ],
  tariffs: [
    {
      id: 'house-65',
      chamber: 'house',
      date: { en: 'Feb. 11, 2026', es: '11 de febrero de 2026', zh: '2026年2月11日' },
      official: 'On Passage: H.J.Res. 72',
      headline: {
        en: 'End emergency behind tariffs on Canadian goods',
        es: 'Poner fin a la emergencia en que se basan los aranceles a productos canadienses',
        zh: '终止对加拿大商品加征关税所依据的紧急状态',
      },
      outcome: 'passed',
      yea: 219,
      nay: 211,
      members: [{ name: 'Jeffries', vote: 'yea' }],
      source: houseSource(65),
    },
    {
      id: 'senate-218',
      chamber: 'senate',
      date: { en: 'Aug. 3, 2026', es: '3 de agosto de 2026', zh: '2026年8月3日' },
      official: 'Motion to Invoke Cloture: Motion to Proceed to H.R. 6500',
      headline: {
        en: 'Advance extension of Africa trade deal and customs fees',
        es: 'Avanzar la prórroga del acuerdo comercial con África y de las tasas aduaneras',
        zh: '推进延长对非洲贸易协定和海关收费',
      },
      outcome: 'passed',
      yea: 89,
      nay: 4,
      members: [{ name: 'Schumer', vote: 'yea' }, { name: 'Gillibrand', vote: 'yea' }],
      source: senateSource('00218'),
    },
    {
      id: 'house-15',
      chamber: 'house',
      date: { en: 'Jan. 13, 2026', es: '13 de enero de 2026', zh: '2026年1月13日' },
      official: 'On Motion to Suspend the Rules and Pass, as Amended: H.R. 6504',
      headline: {
        en: 'Extend duty-free trade benefits for Haitian apparel',
        es: 'Prorrogar los beneficios comerciales libres de aranceles para la ropa haitiana',
        zh: '延长海地服装的免关税贸易优惠',
      },
      outcome: 'passed',
      yea: 345,
      nay: 45,
      members: [{ name: 'Jeffries', vote: 'yea' }],
      source: houseSource(15),
    },
  ],
};
