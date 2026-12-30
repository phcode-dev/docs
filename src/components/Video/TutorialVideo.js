import React, {useEffect, useRef, useState} from 'react';
import Head from '@docusaurus/Head';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {usePluginData} from '@docusaurus/useGlobalData';
import {observePlayback} from './playback.mjs';

export default function TutorialVideo({children, metadata, ...props}) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  const {withBaseUrl} = useBaseUrlUtils();
  const {uploadDates} = usePluginData('phoenix-tutorial-media');
  const mediaChildren = React.Children.toArray(children).filter(React.isValidElement);
  const source = mediaChildren.find(child => child.type === 'source');
  const captions = mediaChildren.find(child => child.type === 'track' && child.props.kind === 'captions');
  let structuredData;

  if (metadata) {
    if (!source?.props.src || !props.poster) {
      throw new Error('TutorialVideo metadata requires a video source and a poster image.');
    }
    // Derive media URLs from the player so metadata always describes the video
    // that readers can watch. Absolute URLs use the site's canonical host.
    structuredData = {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      '@id': withBaseUrl(source.props.src, {absolute: true}),
      name: metadata.name,
      description: metadata.description,
      thumbnailUrl: [withBaseUrl(props.poster, {absolute: true})],
      contentUrl: withBaseUrl(source.props.src, {absolute: true}),
      encodingFormat: source.props.type,
      duration: metadata.duration,
      dateCreated: metadata.dateCreated,
      ...(uploadDates[source.props.src] ? {uploadDate: uploadDates[source.props.src]} : {}),
      ...(captions ? {
        inLanguage: captions.props.srcLang,
        caption: {
          '@type': 'MediaObject',
          contentUrl: withBaseUrl(captions.props.src, {absolute: true}),
          encodingFormat: 'text/vtt',
          inLanguage: captions.props.srcLang,
        },
      } : {}),
    };
  }

  useEffect(() => observePlayback(ref.current), []);

  return <>
    {structuredData && <Head>
      <script type="application/ld+json" key={structuredData.contentUrl}>
        {JSON.stringify(structuredData).replace(/</g, '\\u003c')}
      </script>
    </Head>}
    <video preload="metadata" {...props} ref={ref} controls muted playsInline
      onError={() => setFailed(true)} onLoadedMetadata={() => setFailed(false)}>{children}</video>
    {failed && <p role="status">
      This video couldn’t load. Follow the written steps below
      {source?.props.src && <>, or <a href={withBaseUrl(source.props.src)}>open the video directly</a></>}.
    </p>}
  </>;
}
