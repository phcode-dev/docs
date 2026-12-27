import React from 'react';
import Layout from '@theme/Layout';
import {useHistory, useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import VideoGrid from './VideoGrid';
import styles from './VideoLibrary.module.css';

const empty = {topic: '', edition: '', device: '', search: ''};

function Filter({label, value, options, onChange, className}) {
  return <select aria-label={label} value={value} onChange={event => onChange(event.target.value)} className={className}>
    <option value="">All {label.toLowerCase()}s</option>
    {options.map(([id, name, disabled]) => <option key={id} value={id} disabled={disabled}>{name}</option>)}
  </select>;
}

export default function VideoLibrary({library}) {
  const location = useLocation();
  const history = useHistory();
  // Back should restore the list without sending search terms to analytics
  // or generating crawlable URLs for each combination.
  const filters = (useIsBrowser() && location.state?.videoFilters) || empty;
  function change(values) {
    history.replace({...location, state: {...location.state, videoFilters: {...filters, ...values}}});
  }
  const {topic, edition, device, search} = filters;
  const devices = [...new Set(library.map(item => item.device).filter(Boolean))].sort();
  const topics = [...new Set(library.map(item => item.topic || 'Other videos'))];
  const terms = search.toLowerCase().trim().split(/\s+/);
  const groups = new Map(topics.map(name => [name, []]));
  let count = 0;
  for (const item of library) {
    if (edition && item.edition !== edition && item.edition !== 'both') continue;
    if (device && item.device !== device) continue;
    const text = [item.title, item.topic, item.device, item.editionLabel].join(' ').toLowerCase();
    if (!terms.every(term => text.includes(term))) continue;
    groups.get(item.topic || 'Other videos').push(item);
    count++;
  }
  const total = topic ? groups.get(topic)?.length || 0 : count;
  const active = Object.values(filters).some(Boolean);
  return <Layout title="Video library" description="Watch short Phoenix Code tutorials. Find a task by topic, edition or device, then open the video, transcript and step-by-step guide.">
    <main className={styles.library} data-video-results={total}>
      <header className={styles.header}>
        <h1>Video library</h1>
        <div role="search" aria-label="Filter videos" className={styles.controls}>
          <label className={styles.search}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
            </svg>
            <input type="search" placeholder="Search videos" aria-label="Search videos" data-clarity-mask="true"
              value={search} onChange={event => change({search: event.target.value})} />
          </label>
          <Filter label="Topic" className={styles.mobile} value={topic}
            options={topics.map(t => [t, t, !groups.get(t).length && topic !== t])}
            onChange={topic => change({topic})} />
          <Filter label="Edition" value={edition} options={[['pro', 'Phoenix Pro'], ['community', 'Community (free)']]}
            onChange={edition => change({edition})} />
          <Filter label="Device" value={device} options={devices.map(d => [d, d])} onChange={device => change({device})} />
        </div>
      </header>
      <div className={styles.layout}>
        <aside className={styles.topics} aria-label="Filter by topic">
          <h2>Topics</h2>
          {['', ...topics].map(name =>
            <button key={name} type="button" aria-pressed={name === topic}
              disabled={Boolean(name && name !== topic && !groups.get(name).length)} onClick={() => change({topic: name})}>
              {name || 'All topics'} <span>{name ? groups.get(name).length : count}</span>
            </button>)}
        </aside>
        <div className={styles.results}>
          <div className={active ? styles.status : 'sr-only'}>
            <span role="status">{total} {total === 1 ? 'video' : 'videos'}</span>
            {active && <button type="button" onClick={() => change(empty)}>Clear filters</button>}
          </div>
          {!total && <p>No videos match these filters. Try a different search or clear the filters.</p>}
          {[...groups].filter(([name, items]) => items.length && (!topic || topic === name)).map(([name, items]) =>
            <section key={name}>
              <h2>{name}</h2>
              <VideoGrid items={items} source="library" />
            </section>)}
        </div>
      </div>
    </main>
  </Layout>;
}
