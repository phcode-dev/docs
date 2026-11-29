import React from 'react';
import VideoWatchPage from '@site/src/components/Video/VideoWatchPage';
import videos from '@site/src/data/anchor-tutorial-videos.json';

export default function DesktopAskAIAnchorVideoPage() {
  return <VideoWatchPage video={videos.desktopAI} guideLinkText="Get the café menu and copy the Ask AI prompt" />;
}
