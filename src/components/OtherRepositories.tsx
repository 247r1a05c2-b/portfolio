import { ChevronDown, ExternalLink, Github } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { PORTFOLIO_DATA } from '@/data/portfolio-data';
import { useState } from 'react';

export function OtherRepositories() {
  const [open, setOpen] = useState(false);

  return (
    <AnimatedSection id="github" className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border bg-card hover:border-accent/50 transition-colors font-medium">
            <Github className="w-5 h-5" />
            {open ? 'Hide More Projects' : 'Explore More GitHub Work'}
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          <p className="text-sm text-muted-foreground mt-3">Additional applications, coursework and engineering experiments.</p>
        </div>

        {open && (
          <div className="grid md:grid-cols-2 gap-5 mt-8">
            {PORTFOLIO_DATA.otherProjects.map((repo: any) => (
              <div key={repo.name} className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{repo.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{repo.description}</p>
                    {repo.demo && <a href={repo.demo} target="_blank" rel="noreferrer" className="inline-block mt-2 text-sm text-accent hover:underline">Live demo</a>}
                  </div>
                  <a href={repo.url} target="_blank" rel="noreferrer" aria-label={`Open ${repo.name} GitHub repository`} className="text-muted-foreground hover:text-accent">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
