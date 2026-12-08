import { ArrowUpRight } from 'lucide-react';
import type { VercelProject } from '../lib/work';

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

// Uses the experience list's row styles; a project with a vercel.app alias gets the two-link row.
const ProjectRow = ({ name, url, alsoAt, index }: VercelProject & { index: number }) => {
  const indexLabel = <span className="work-index">{String(index + 1).padStart(2, '0')}</span>;
  const meta = <span className="work-meta">{url.includes('.vercel.app') ? 'vercel.app' : 'Custom domain'}</span>;
  const arrow = <span className="work-arrow"><ArrowUpRight size={18} /></span>;

  if (!alsoAt) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className="work-row">
        {indexLabel}
        <span className="work-company">{name}<small>{host(url)}</small></span>
        {meta}
        {arrow}
      </a>
    );
  }

  return (
    <div className="work-row work-row--multi">
      {indexLabel}
      <span className="work-company">
        <a href={url} target="_blank" rel="noreferrer" className="work-main-link">{name}</a>
        <small>{host(url)}</small>
        <small className="work-web">
          Also at <a href={alsoAt} target="_blank" rel="noreferrer">{host(alsoAt)}</a>
        </small>
      </span>
      {meta}
      {arrow}
    </div>
  );
};

export default ProjectRow;
