import { useId, useState, type FormEvent, type RefObject } from 'react';
import { Printer, X } from 'lucide-react';
import { LANGUAGES, TOPICS, type Language, type Topic } from '../lib/pocket-paper';

export type PaperOrder = { topic: Topic; language: Language };

/**
 * The order slip at the bookshop's counter: pick what you care about and a language, then
 * press Done and the printer prints it. Each language is named in its own script.
 */
const PaperOrderForm = ({ initial, onDone, onCancel, cancelRef }: {
  initial: PaperOrder;
  onDone: (order: PaperOrder) => void;
  onCancel: () => void;
  cancelRef?: RefObject<HTMLButtonElement>;
}) => {
  const [topic, setTopic] = useState(initial.topic);
  const [language, setLanguage] = useState(initial.language);
  const id = useId();
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onDone({ topic, language });
  };

  return (
    <form className="shop-order" onSubmit={submit}>
      <button ref={cancelRef} type="button" className="shop-paper-close" onClick={onCancel} aria-label="Put the slip back"><X size={16} /></button>
      <p className="paper-slip-title">Order slip</p>
      <fieldset className="shop-order-group">
        <legend>What do you care about?</legend>
        <div className="shop-chips">
          {TOPICS.map((option) => (
            <label key={option.id} className="shop-chip">
              <input type="radio" name={`${id}-topic`} value={option.id} checked={topic === option.id} onChange={() => setTopic(option.id)} />
              <span>{option.name.en}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="shop-order-group">
        <legend>In what language?</legend>
        <div className="shop-chips">
          {LANGUAGES.map((option) => (
            <label key={option.id} className="shop-chip">
              <input type="radio" name={`${id}-language`} value={option.id} checked={language === option.id} onChange={() => setLanguage(option.id)} />
              <span lang={option.htmlLang} dir={option.dir}>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="shop-order-done"><Printer size={15} /> Done</button>
    </form>
  );
};

export default PaperOrderForm;
