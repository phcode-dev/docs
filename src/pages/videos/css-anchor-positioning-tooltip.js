import React from 'react';
import VideoWatchPage from '@site/src/components/Video/VideoWatchPage';
import tooltipVideo from '@site/src/data/css-anchor-tooltip-video.json';

export default function CssAnchorTooltipVideo() {
  return <VideoWatchPage video={tooltipVideo} guideLinkText="Get the CSS for the tooltip" />;
}
