import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {pageTitle} from '@site/src/pageTitle';
import RecordedVideo from './RecordedVideo';
import VideoGrid from './VideoGrid';
import styles from './VideoWatchPage.module.css';

export default function VideoWatchPage({video}) {
  const {withBaseUrl} = useBaseUrlUtils();
  const poster = withBaseUrl(video.poster, {absolute: true});
  const seconds = Math.round(Number(video.metadata.duration.slice(2, -1)));

  return <Layout title={pageTitle(video.title, `${video.title} — video`)} description={video.metadata.description}>
    <Head>
      <meta property="og:image" content={poster} />
      <meta name="twitter:image" content={poster} />
    </Head>
    <main className={styles.main}>
      <article aria-labelledby="video-title">
        <header>
          <h1 id="video-title">{video.title}</h1>
          <p className={styles.duration}>{seconds} seconds · On-screen instructions</p>
        </header>
        <RecordedVideo key={video.source} video={video} className={styles.player} />
        <div className={`${styles.description} ${styles.links}`}>
          {video.nextWatchPath && (
            <p><Link rel="next" to={video.nextWatchPath}>Next video · {video.nextTitle}</Link></p>
          )}
          <p>{video.context}</p>
          <p><Link to={video.guidePath}>{video.guideLinkText || 'Read the full guide'}</Link></p>
          <details className={styles.transcript}>
            <summary>Read the video’s on-screen instructions</summary>
            <ol>
              {video.instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}
            </ol>
          </details>
        </div>
      </article>
      <aside aria-label="More videos" className={styles.more}>
        <div className={styles.browse}>
          {video.related.length > 0 && <h2>Related videos</h2>}
          <Link to="/videos">Browse all videos</Link>
        </div>
        {video.related.length > 0 && <VideoGrid items={video.related} source="related" />}
      </aside>
    </main>
  </Layout>;
}
