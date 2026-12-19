import { ArrowUpRight } from 'lucide-react';
import { writing, writingProfiles } from '../data/writing';
import SpotlightSection from './SpotlightSection';

export default function Writing() {
  return (
    <SpotlightSection id="writing" label="WRITING" className="section-shell bg-background">
      <div className="page-width">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="section-heading text-foreground">Technical write-ups</h2>
            <p className="section-copy mt-3">Project write-ups, engineering notes, and web development tools.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {writingProfiles.map(({ name, url }) => (
              <a key={url} href={url} className="writing-profile-link" target="_blank" rel="noopener noreferrer">
                {name} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <ul className="writing-list">
          {writing.map(({ title, summary, publication, minutes, url }) => (
            <li key={url} className="writing-entry">
              <p className="whitespace-nowrap text-sm text-muted-2">
                {publication}{minutes ? ` · ${minutes} min read` : ''}
              </p>
              <div>
                <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {title} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted">{summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SpotlightSection>
  );
}
