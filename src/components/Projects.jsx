import { assetUrl } from '../api.js';
import { useMemo, useRef, useState } from 'react';
import { playSfx } from '../sfx.js';
import { DynamicIcon, IconSearch, IconArrowUpRight, IconGithub, IconArrowDown, IconArrowUp } from './Icons.jsx';

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'mern', label: 'MERN Stack' },
  { key: 'frontend', label: 'Frontend • 3D' },
  { key: 'backend', label: 'Backend APIs' },
  { key: 'fullstack', label: 'Full-Stack', hideIfEmpty: true }
];

const CATEGORY_LABEL = { mern: 'MERN STACK', frontend: 'FRONTEND', backend: 'BACKEND', fullstack: 'FULL-STACK' };

// Home page shows only the projects marked "Show on home page" in the admin panel.
// If none are marked, the first 6 are shown. "View All Projects" reveals everything.
const FALLBACK_COUNT = 6;

export default function Projects({ projects }) {
  const sectionRef = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const featured = useMemo(() => {
    const picked = projects.filter((p) => p.featured);
    return picked.length ? picked : projects.slice(0, FALLBACK_COUNT);
  }, [projects]);

  // in "all" view the featured ones come first, then the rest
  const everything = useMemo(() => {
    const ids = new Set(featured.map((p) => p._id));
    return [...featured, ...projects.filter((p) => !ids.has(p._id))];
  }, [projects, featured]);

  const hiddenCount = projects.length - featured.length;
  const pool = showAll ? everything : featured;

  const counts = useMemo(() => {
    const c = { all: everything.length };
    everything.forEach((p) => { c[p.category] = (c[p.category] || 0) + 1; });
    return c;
  }, [everything]);

  const q = query.trim().toLowerCase();
  const visible = showAll
    ? pool.filter((p) => {
        const okCat = category === 'all' || p.category === category;
        const hay = [p.title, p.description, ...(p.techTags || [])].join(' ').toLowerCase();
        return okCat && (!q || hay.includes(q));
      })
    : pool;

  const toggleAll = () => {
    playSfx('click');
    if (showAll) {
      setShowAll(false); setCategory('all'); setQuery('');
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setShowAll(true);
    }
  };

  const openDemo = (p) => {
    playSfx('click');
    if (p.liveUrl && p.liveUrl !== '#' && p.liveUrl !== '#boot') return window.open(p.liveUrl, '_blank', 'noopener');
    alert(`Live demo for "${p.title}" is not linked yet.\n\nAdd the demo URL from Admin → Projects.`);
  };

  return (
    <section id="projects" ref={sectionRef} className="section projects">
      <div className="section__inner">
        <div className="block-head">
        <div className="block-head__side">
        <span className="block-head__label">PORTFOLIO // 04</span>
        <div className="block-head__line"></div>
        </div>
        <h2 className="block-head__title">Selected Projects &amp; <em>Live Applications</em></h2>
        </div>

        {showAll && (
          <div className="projects__toolbar">
            <div className="projects__search">
              <span className="projects__search-icon"><IconSearch size={18} /></span>
              <input
                type="text"
                id="projectSearchInput"
                placeholder="Search projects by tech (e.g., React, Stripe, Socket)..."
                aria-label="Search projects"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filters" id="projectFilters">
              {FILTERS.filter((f) => !f.hideIfEmpty || counts[f.key]).map((f) => (
                <button
                  key={f.key}
                  className={`filter${category === f.key ? ' active' : ''}`}
                  data-filter={f.key}
                  onClick={() => { playSfx('click'); setCategory(f.key); }}
                >
                  <span className="filter__label">{f.label}</span>{' '}
                  <span className="filter__count">({counts[f.key] || 0})</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="projects__grid" id="projectsGrid">
          {visible.map((p) => (
            <article className="project-card" key={p._id} data-category={p.category} style={{ display: 'flex' }}>
              <div className="project-card__inner">
                <div
                  className={`project-card__media ${p.gradientClass || 'grad-blue'}`}
                  style={p.image ? { backgroundImage: `url(${assetUrl(p.image)})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
                >
                  <span className="project-card__cat">{p.label || CATEGORY_LABEL[p.category]}</span>
                  <span className="project-card__year">{p.year}</span>
                  {!p.image && <div className="project-card__symbol"><DynamicIcon value={p.symbol} size={56} fallback={IconArrowUpRight} /></div>}
                  <div className="project-card__code">
                    <code>{p.codeSnippet}</code>
                  </div>
                </div>

                <div className="project-card__body">
                  <div className="project-card__row">
                    <h3 className="project-card__title">{p.title}</h3>
                  </div>
                  <p className="project-card__desc">{p.description}</p>
                  <div className="project-card__tags">
                    {(p.techTags || []).map((t) => <span className="project-card__tag" key={t}>{t}</span>)}
                  </div>
                  <div className="project-card__foot">
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="project-card__foot-btn"><IconGithub size={16} /> GitHub Code</a>
                    <button className="project-card__demo-btn" onClick={() => openDemo(p)} title="Open Live Demo">
                      <span>Live Demo <IconArrowUpRight size={15} /></span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
          {!visible.length && <p className="projects__empty">No projects match your search.</p>}
        </div>

        {hiddenCount > 0 && (
          <div className="projects__more">
            <button type="button" className="btn btn--outline btn--lg" onClick={toggleAll}>
              <span className="btn__text">
                {showAll ? <>Show Featured Only <IconArrowUp size={18} /></> : <>View All Projects ({projects.length}) <IconArrowDown size={18} /></>}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
