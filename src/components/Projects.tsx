import { useState } from 'react';
import { flushSync } from 'react-dom';
import { projectGroups } from '../data';
import { prefersReducedMotion } from '../motion/gsap';
import ProjectIcon from './ProjectIcon';

const filters = ['All', ...projectGroups.map(group => group.title)];
const cards = projectGroups.flatMap(group => group.projects.map(project => ({ ...project, group: group.title })));

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const choose = (next: string) => {
    if (next === filter) return;
    if (!('startViewTransition' in document) || prefersReducedMotion()) {
      setFilter(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setFilter(next)));
  };

  return (
    <>
      <div role="group" aria-label="Filter projects" data-reveal="rise" className="flex flex-wrap gap-2">
        {filters.map(name => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => choose(name)} className="btn btn-line !min-h-11 !px-4">
            {name}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {cards.map(({ title, tech, desc, status, link, group }, i) => (
          <li
            key={title}
            data-reveal="card"
            hidden={filter !== 'All' && filter !== group}
            style={{ viewTransitionName: `project-${i}` }}
          >
            <article className="part flex h-full flex-col p-5 sm:p-6">
              <ProjectIcon title={title} />
              <h3 className="mt-6 text-[1.375rem]">{title}</h3>
              {status && <p className="status mt-1 font-medium">{status}</p>}
              <p className="mt-3">{desc}</p>
              <p className="soft mt-auto pt-5 text-base">{tech}</p>
              {link && (
                <a href={link} target="_blank" rel="noopener noreferrer" className="mt-3 self-start font-medium underline decoration-signal decoration-2 underline-offset-4">
                  Visit {title}
                </a>
              )}
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
