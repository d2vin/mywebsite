import { useId, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ISSUES, LANGUAGES, STRINGS, TOPICS, type Language, type PaperVote, type Topic } from '../lib/pocket-paper';

type Strings = (typeof STRINGS)[Language];

const Vote = ({ vote, language, t, lead = false }: { vote: PaperVote; language: Language; t: Strings; lead?: boolean }) => (
  <div className={`paper-vote${lead ? ' paper-vote--lead' : ''}`}>
    <p className="paper-vote-meta">{vote.chamber === 'house' ? t.house : t.senate} · {vote.date[language]}</p>
    <h4>{vote.headline[language]}</h4>
    <p className="paper-vote-result"><b>{vote.outcome === 'passed' ? t.passed : t.rejected}</b> {vote.yea}–{vote.nay}</p>
    <p className="paper-vote-members">
      <span>{vote.chamber === 'house' ? t.representative : t.senators}</span>
      {vote.members.map((member) => (
        <b key={member.name} className={`paper-member paper-member--${member.vote}`}>{member.name} <i>{t.votes[member.vote]}</i></b>
      ))}
    </p>
    {/* The official title is only ever published in English, so it stays in English in every edition. */}
    <p className="paper-vote-official"><span>{t.official}</span> <span lang="en">{vote.official}</span></p>
    <a href={vote.source.url} target="_blank" rel="noreferrer" className="paper-vote-source">{t.source}: {vote.source.label} <ArrowUpRight size={10} /></a>
  </div>
);

/**
 * A sample pocket paper with its order slip: pick a topic and a language and the issue prints again.
 * It is the inside page of the homepage's paper, and what the printer in the bookshop hands over.
 */
const PaperIssue = () => {
  const [topic, setTopic] = useState<Topic>('housing');
  const [language, setLanguage] = useState<Language>('en');
  // Two of these can be on screen at once, so each needs its own radio groups.
  const id = useId();
  const t = STRINGS[language];
  const [lead, ...briefs] = ISSUES[topic];
  const topicOption = TOPICS.find((option) => option.id === topic);
  const languageOption = LANGUAGES.find((option) => option.id === language);

  return (
    <>
      <div className="paper-slip">
        <span className="paper-slip-title">Order slip</span>
        <div role="radiogroup" aria-label="Topic">
          <span aria-hidden="true">Topic</span>
          {TOPICS.map((option) => (
            <label key={option.id}>
              <input type="radio" name={`${id}-topic`} checked={topic === option.id} onChange={() => setTopic(option.id)} />
              <span>{option.name.en}</span>
            </label>
          ))}
        </div>
        <div role="radiogroup" aria-label="Language">
          <span aria-hidden="true">Language</span>
          {LANGUAGES.map((option) => (
            <label key={option.id}>
              <input type="radio" name={`${id}-language`} checked={language === option.id} onChange={() => setLanguage(option.id)} />
              <span lang={option.htmlLang}>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Screen readers hear this short line instead of the whole issue being read out again. */}
      <p className="sr-only" role="status">Now showing {topicOption?.name.en} in {languageOption?.label}</p>
      <article key={`${topic}-${language}`} className="paper-issue" lang={languageOption?.htmlLang}>
        <header className="paper-issue-head">
          <p>{t.paperOn}</p>
          <h3>{topicOption?.name[language]}</h3>
          <p>{t.printedFor}</p>
        </header>
        <Vote vote={lead} language={language} t={t} lead />
        <div className="paper-briefs">
          {briefs.map((vote) => <Vote key={vote.id} vote={vote} language={language} t={t} />)}
        </div>
        <p className="paper-issue-foot">{t.footer}</p>
      </article>
      <p className="paper-fineprint">Sample issue. The votes are real and come from OpenVote. The Spanish and Chinese are sample translations.</p>
    </>
  );
};

export default PaperIssue;
