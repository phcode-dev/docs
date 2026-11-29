import React from 'react';
import VideoWatchPage from '@site/src/components/Video/VideoWatchPage';
import videos from '@site/src/data/startup-recovery-videos.json';

export default function LinuxRepairVideoPage() {
  return <VideoWatchPage video={videos.linux} guideLinkText="Follow the Linux repair steps" />;
}
