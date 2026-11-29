import React from 'react';
import VideoWatchPage from '@site/src/components/Video/VideoWatchPage';
import videos from '@site/src/data/anchor-tutorial-videos.json';

export default function ProAnchorVideoPage() {
  return <VideoWatchPage video={videos.pro} guideLinkText="Follow the Phoenix Pro steps and download the café menu" />;
}
