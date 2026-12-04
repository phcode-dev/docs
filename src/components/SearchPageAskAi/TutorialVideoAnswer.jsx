import React, {useId, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import videos from '@generated/phoenix-tutorial-media/default/ask-ai-videos.json';
import {findAnswerVideo, prefersTextOnly} from './find-answer-video.mjs';
import styles from './TutorialVideoAnswer.module.css';

function VideoPreview({video}) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const playerId = useId();
  const poster = useBaseUrl(video.poster);
  const source = useBaseUrl(video.source);
  const captions = useBaseUrl(video.captions);
  const watchPage = useBaseUrl(video.watchPath);
  const minutes = Math.floor(video.seconds / 60);
  const duration = minutes ? `${minutes} min ${video.seconds % 60} sec` : `${video.seconds} sec`;
  const action = open ? 'Hide video' : 'Play video';

  return <div className={styles.preview}>
    <button className={styles.toggle} type="button" aria-expanded={open} aria-controls={playerId}
      onClick={() => {setFailed(false); setOpen(!open);}}>
      <span className={styles.thumbnail} aria-hidden="true">
        <img src={poster} alt="" loading="lazy" />
        <span className={styles.icon}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            {open ? <path d="m6 14 6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.5" /> :
              <path d="M8 4.5v15l12-7.5z" fill="currentColor" />}
          </svg>
        </span>
      </span>
      <span className={styles.label}>
        <strong>{video.title}</strong>
        <span>{`${action} · ${duration}`}</span>
      </span>
    </button>
    <div id={playerId} hidden={!open}>
      {open && <>
        {failed ? <p role="status" className={styles.error}>The video couldn’t load.</p> :
          <video controls muted playsInline autoPlay width={video.width} height={video.height}
            poster={poster} aria-label={video.title} onError={() => setFailed(true)}>
            <source src={source} type="video/mp4" onError={() => setFailed(true)} />
            <track kind="captions" src={captions} srcLang="en" label="English" />
          </video>}
        <a className={styles.watchLink} href={watchPage} target="_blank" rel="noopener noreferrer">
          Video and transcript<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </>}
    </div>
  </div>;
}

export default function TutorialVideoAnswer({links, question}) {
  const origin = useDocusaurusContext().siteConfig.url;
  if (prefersTextOnly(question)) return null;
  const video = findAnswerVideo(videos, links, origin);
  return video ? <VideoPreview key={video.watchPath} video={video} /> : null;
}
