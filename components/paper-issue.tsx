import { useId, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  ISSUES, LANGUAGES, STRINGS, TOPICS, formatCount, formatDate, languageOf, sourceHost, topicOf,
  type Language, type PaperVote, type Topic,
} from '../lib/pocket-paper';

type Strings = (typeof STRINGS)[Language];

const Vote = ({ vote, language, t, lead = false }: { vote: PaperVote; language: Language; t: Strings; lead?: boolean }) => (
  <div className={`paper-vote${lead ? ' paper-vote--lead' : ''}`}>
    <p className="paper-vote-meta">{vote.chamber === 'house' ? t.house : t.senate} · {formatDate(vote.date, language)}</p>
    <h4>{vote.headline[language]}</h4>
    <p className="paper-vote-result"><b>{vote.outcome === 'passed' ? t.passed : t.rejected}</b> {formatCount(vote.yea, language)}–{formatCount(vote.nay, language)}</p>
    <p className="paper-vote-members">
      <span>{vote.chamber === 'house' ? t.representative : t.senators}</span>
      {vote.members.map((member) => (
        <b key={member.name} className={`paper-member paper-member--${member.vote}`}><bdi>{member.name}</bdi> <i>{t.votes[member.vote]}</i></b>
      ))}
    </p>
    {/* The official title is only ever published in English, so it stays in English in every edition. */}
    <p className="paper-vote-official"><span>{t.official}</span> <span lang="en" dir="ltr">{vote.official}</span></p>
    <a href={vote.source} target="_blank" rel="noreferrer" className="paper-vote-source">{t.source}: <bdi>{sourceHost(vote.source)}</bdi> <ArrowUpRight size={10} /></a>
  </div>
);

/** One printed pocket paper: three votes on a topic, in a language. */
export const PaperIssue = ({ topic, language }: { topic: Topic; language: Language }) => {
  const t = STRINGS[language];
  const [lead, ...briefs] = ISSUES[topic];
  const { htmlLang, dir } = languageOf(language);
  return (
    <article key={`${topic}-${language}`} className="paper-issue" lang={htmlLang} dir={dir}>
      <header className="paper-issue-head">
        <p>{t.paperOn}</p>
        {/* Long names, like "Здравоохранение", get a smaller size so they fit on one line. */}
        <h3 className={topicOf(topic).name[language].length > 11 ? 'is-long' : undefined}>{topicOf(topic).name[language]}</h3>
        <p>{t.printedFor}</p>
      </header>
      <Vote vote={lead} language={language} t={t} lead />
      <div className="paper-briefs">
        {briefs.map((vote) => <Vote key={vote.id} vote={vote} language={language} t={t} />)}
      </div>
      <p className="paper-issue-foot">{t.footer}</p>
    </article>
  );
};

export const PAPER_FINEPRINT = 'Sample issue. The votes are real and come from OpenVote. The translations are samples.';

/**
 * The homepage's sample paper: an order slip with a topic and a language, and the issue it prints.
 * The slip uses two plain dropdowns, so any number of topics and languages fit on one line.
 */
const PaperSample = () => {
  const [topic, setTopic] = useState<Topic>('housing');
  const [language, setLanguage] = useState<Language>('en');
  const id = useId();

  return (
    <>
      <div className="paper-slip">
        <span className="paper-slip-title">Order slip</span>
        <label className="paper-field" htmlFor={`${id}-topic`}>
          <span>Topic</span>
          <span className="paper-select">
            <select id={`${id}-topic`} value={topic} onChange={(event) => setTopic(event.target.value as Topic)}>
              {TOPICS.map((option) => <option key={option.id} value={option.id}>{option.name.en}</option>)}
            </select>
            <ChevronDown size={12} aria-hidden="true" />
          </span>
        </label>
        <label className="paper-field" htmlFor={`${id}-language`}>
          <span>Language</span>
          <span className="paper-select">
            <select id={`${id}-language`} value={language} onChange={(event) => setLanguage(event.target.value as Language)}>
              {LANGUAGES.map((option) => <option key={option.id} value={option.id} lang={option.htmlLang}>{option.label}</option>)}
            </select>
            <ChevronDown size={12} aria-hidden="true" />
          </span>
        </label>
      </div>

      {/* Screen readers hear this short line instead of the whole issue being read out again. */}
      <p className="sr-only" role="status">Now showing {topicOf(topic).name.en} in {languageOf(language).label}</p>
      <PaperIssue topic={topic} language={language} />
      <p className="paper-fineprint">{PAPER_FINEPRINT}</p>
    </>
  );
};

export default PaperSample;
