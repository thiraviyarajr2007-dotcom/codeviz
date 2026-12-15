import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';
import { LabArt } from '../components/LabArt';
import { VISUALIZER_LINKS } from '../data/catalog';

const artKinds: Record<string, string> = {
  '/workspace?course=dsa&lesson=dsa-1': 'binary-search',
  '/visualize/bubble-sort': 'bubble-sort',
  '/visualize/stack-queue-linked-list': 'stack-queue-linked-list',
  '/visualize/binary-trees-graph-traversal': 'binary-trees-graph-traversal',
  '/visualize/python-tracing': 'python-tracing',
  '/visualize/c-pointers': 'c-pointers',
  '/visualize/sql-joins': 'sql-joins',
  '/visualize/postgresql': 'postgresql',
};

export const VisualizerCatalogPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(VISUALIZER_LINKS.map(lab => lab.category))];
  const labs = useMemo(() => VISUALIZER_LINKS.map(lab => ({...lab, art: artKinds[lab.path] || 'binary-search'})).filter(lab =>
    (category === 'All' || lab.category === category) &&
    (lab.title + ' ' + lab.category).toLowerCase().includes(query.trim().toLowerCase())
  ), [query, category]);

  return <div className="cv-public min-h-screen">
    <PublicNavbar />
    <main className="cv-landing cv-lab-catalog">
      <nav aria-label="Breadcrumb" className="cv-catalog-crumb"><Link to="/">Home</Link> / <span>Visualizers</span></nav>
      <header className="cv-catalog-heading">
        <span className="cv-pill">{VISUALIZER_LINKS.length} visual labs</span>
        <h1>Concept Visualizers</h1>
        <p>Explore algorithms, memory and databases one execution step at a time.</p>
      </header>
      <section aria-label="Find a visualizer" className="cv-catalog-filters">
        <label className="cv-search-label">Search labs
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search concepts or categories" />
        </label>
        <div className="cv-categories" aria-label="Lab categories">
          {categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
      </section>
      <p role="status" className="cv-result-count">{labs.length} {labs.length === 1 ? 'lab' : 'labs'} found</p>
      {labs.length ? <div className="cv-lab-grid">
        {labs.map(lab => <Link key={lab.path} to={lab.path} className="cv-lab-tile">
          <div className="cv-lab-art"><LabArt kind={lab.art}/></div>
          <strong>{lab.title}</strong><span>{lab.category} <b aria-hidden="true">→</b></span>
        </Link>)}
      </div> : <div className="cv-panel">
        <h2>No matching labs</h2>
        <button type="button" className="cv-button-secondary" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button>
      </div>}
    </main>
  </div>;
};
