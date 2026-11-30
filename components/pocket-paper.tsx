import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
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

const steps = [
  { title: 'Come in', text: 'For the vintage clothes, used books and cheap coffee.' },
  { title: 'Name a topic', text: 'Housing, tariffs, whatever you care about. We print your pocket newspaper on the spot.' },
  { title: 'Read your reps', text: 'The latest votes and how your representatives voted, in your language. Every item cites the official record. No pundits.' },
  { title: 'Pass it on', text: 'Circle a vote and ask a neighbor what they think. Once a month a writer reads, then everyone goes through the latest votes over coffee.' },
];

const PocketPaper = () => {
  const [topic, setTopic] = useState<Topic>('housing');
  const [language, setLanguage] = useState<Language>('en');
  const t = STRINGS[language];
  const [lead, ...briefs] = ISSUES[topic];
  const topicOption = TOPICS.find((option) => option.id === topic);
  const languageOption = LANGUAGES.find((option) => option.id === language);

  return (
    <section className="feature-section feature-section--lead paper-section" id="david-prize" aria-labelledby="paper-headline">
      {/* One of the site's cards, laid out as an open paper. */}
      <div className="feature-card paper">
        <div className="paper-spread">
          {/* Front page: the pitch. */}
          <article className="paper-page paper-front">
            <p className="paper-folio"><span>Vol. 1 · No. 1</span><span>Brooklyn, N.Y.</span></p>
            <p className="paper-masthead">The Pocket Paper</p>
            <p className="feature-kicker paper-kicker">My David Prize submission</p>
            <h2 id="paper-headline">Congress,<br />on <em>paper.</em></h2>
            <p className="paper-deck">
              A neighborhood bookshop in Brooklyn where you drop in for vintage clothes, used books and cheap coffee, pick up a custom pocket newspaper of how your representatives voted, in your language, and talk it over with a neighbor.
            </p>
            <div className="paper-columns">
              <p>
                Since 2022 I&apos;ve been building OpenVote, a free app and website that gives votes in Congress plain-English titles linked to the official record. The bookshop takes it offline.
              </p>
              <p>
                A paper gets passed around in a way an app doesn&apos;t. Someone circles a vote and asks the person next to them what they think.
              </p>
            </div>
            {/* Where a paper comes from, in three steps. */}
            <ol className="paper-made" aria-label="How a paper gets made">
              <li><b>600+ votes</b><span>in OpenVote, in plain English</span></li>
              <li><b>Your order</b><span>a topic, your reps, your language</span></li>
              <li><b>One paper</b><span>printed at the counter</span></li>
            </ol>
            <div className="paper-jumps">
              <span>By Devin Minnihan</span>
              <a href="#plan">How it works <ArrowDown size={12} /></a>
              <a href="#openvote">See OpenVote <ArrowDown size={12} /></a>
            </div>
          </article>

          {/* Inside page: a sample issue, reprinted whenever the order slip changes. */}
          <div className="paper-page paper-inside">
            <div className="paper-slip">
              <span className="paper-slip-title">Order slip</span>
              <div role="radiogroup" aria-label="Topic">
                <span aria-hidden="true">Topic</span>
                {TOPICS.map((option) => (
                  <label key={option.id}>
                    <input type="radio" name="paper-topic" checked={topic === option.id} onChange={() => setTopic(option.id)} />
                    <span>{option.name.en}</span>
                  </label>
                ))}
              </div>
              <div role="radiogroup" aria-label="Language">
                <span aria-hidden="true">Language</span>
                {LANGUAGES.map((option) => (
                  <label key={option.id}>
                    <input type="radio" name="paper-language" checked={language === option.id} onChange={() => setLanguage(option.id)} />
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
          </div>
        </div>

        {/* Page two: how the shop works, and what the prize pays for. */}
        <div className="paper-page paper-plan" id="plan">
          <p className="paper-folio"><span>Page 2</span><span>How it works</span></p>
          <ol className="paper-steps">
            {steps.map(({ title, text }, index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="paper-prize">
            <h3>With the prize</h3>
            <p>
              The shop opens: used books on the shelves, a small stage for author nights and a printer behind the counter. A free kit lets any library print the papers too.
            </p>
            <p>
              Congress comes first because OpenVote already covers it. Later the same paper could follow your community board, your school district and the city budget.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PocketPaper;
