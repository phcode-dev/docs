import React from 'react';
import VideoWatchPage from '@site/src/components/Video/VideoWatchPage';
import videos from '@site/src/data/anchor-tutorial-videos.json';

export default function CommunityAnchorVideoPage() {
  return <VideoWatchPage video={videos.community} guideLinkText="Follow the Community steps and copy the HTML" />;
}
