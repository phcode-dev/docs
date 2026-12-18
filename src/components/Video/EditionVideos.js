import React from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RecordedVideo from './RecordedVideo';

// The written steps use the same Docusaurus group and share the reader's selection.
export default function EditionVideos({pro, community}) {
  return (
    <Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
      <TabItem value="pro" label="Phoenix Pro">
        <RecordedVideo video={pro} preload="none" showWatchLink />
      </TabItem>
      <TabItem value="community" label="Community (free)">
        <RecordedVideo video={community} preload="none" showWatchLink />
      </TabItem>
    </Tabs>
  );
}
