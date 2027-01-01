// Based on the Docusaurus SearchResultItem (MIT, Facebook, Inc. and affiliates).
import React from 'react';
import Link from '@docusaurus/Link';
import {decodeHTML} from 'entities';
import {ResultIcon} from '@theme-original/SearchPage/components/ResultIcon';
import styles from './styles.module.css';

// Only the configured match markers become elements. Code and any other
// indexed markup remain escaped text, even inside a highlight.
function Highlight({text}) {
  return text.split(/<mark>(.*?)<\/mark>/gs).map((part, i) =>
    i % 2 ? <mark key={i}>{decodeHTML(part)}</mark> : decodeHTML(part));
}

function Companion({link: {guide, url, video}, onClick}) {
  const edition = video.edition && video.edition[0].toUpperCase() + video.edition.slice(1);
  const label = guide ? 'Read guide' : edition ? `Watch ${edition}` : 'Watch video';
  return (
    <Link to={url} className={styles.companion} onClick={onClick}>
      {!guide && <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
        <path fill="currentColor" d="M2 1v10l9-5z" />
      </svg>}
      {label}{!guide && ` · ${video.seconds} sec`}
      <span className="sr-only">{` — ${video.title}`}</span>
    </Link>
  );
}

export function SearchResults({groups, onSelect, shortcut}) {
  return (
    <ol className={styles.resultList}>
      {shortcut && (
        <li className={styles.result}>
          <Link to={shortcut.url} className={styles.resultLink} onClick={() => onSelect()}>
            <ResultIcon type="lvl1" />
            <span className={styles.resultContent}>
              <span className={styles.breadcrumbs}>
                <span>{shortcut.category}</span>
                <span aria-hidden="true">›</span>
                <span>{shortcut.label}</span>
              </span>
              <strong>{shortcut.title}</strong>
            </span>
          </Link>
        </li>
      )}
      {groups.map(({item, links}, index) => (
        <li key={item.objectID} className={styles.result}>
          <Link to={item.url} className={styles.resultLink} onClick={() => onSelect(item, index + 1)}>
            <ResultIcon type={item.type} />
            <span className={styles.resultContent}>
              <span className={styles.breadcrumbs}>
                {item.breadcrumbs.map((crumb, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span aria-hidden="true">›</span>}
                    <span><Highlight text={crumb} /></span>
                  </React.Fragment>
                ))}
              </span>
              <strong><Highlight text={item.title} /></strong>
              {item.summary && <span className={styles.summary}><Highlight text={item.summary} /></span>}
            </span>
          </Link>
          {links.length > 0 && (
            <div className={styles.companions}>
              {links.map(link => <Companion key={link.url} link={link}
                onClick={() => onSelect(link.item, index + 1)} />)}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
