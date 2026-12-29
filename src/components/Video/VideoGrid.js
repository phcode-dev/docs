import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './VideoGrid.module.css';

function VideoLink({item, source}) {
  const {title, watchPath, seconds, poster, thumbnail, device, editionLabel} = item;
  const preview = useBaseUrl(process.env.NODE_ENV === 'production' ? thumbnail : poster);
  const duration = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  const detail = [editionLabel, device].filter(label => label && !title.includes(label)).join(' · ');
  return <li>
    <Link to={watchPath} className={styles.link} data-video-list={source}>
      <span className={styles.frame} aria-hidden="true" data-no-markdown="">
        <img src={preview} alt="" loading="lazy" />
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="12" fill="#101214" fillOpacity=".85" />
          <path d="M9 6.8 17 12l-8 5.2Z" fill="white" />
        </svg>
        <span className={styles.time}>{duration}</span>
      </span>
      <span className={styles.title}>{title}</span>
      <span className="sr-only">, {seconds} seconds</span>
      {detail && <span className={styles.detail}><span className="sr-only">, </span>{detail}</span>}
      {item.excerpt && <span className={styles.detail}><span className="sr-only">, </span>{item.excerpt}</span>}
    </Link>
  </li>;
}

export default function VideoGrid({items, source}) {
  return <ul className={styles.grid}>
    {items.map(item => <VideoLink item={item} key={item.watchPath} source={source} />)}
  </ul>;
}
