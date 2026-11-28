import React from 'react';
import VideoWatchPage from '@site/src/components/Video/VideoWatchPage';
import videos from '@site/src/data/startup-recovery-videos.json';

export default function MacRepairVideoPage() {
  return <VideoWatchPage video={videos.mac} guideLinkText="Follow the Mac repair steps" />;
}
