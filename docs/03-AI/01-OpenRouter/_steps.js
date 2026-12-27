import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import TabItem from '@theme/TabItem';
import OperatingSystemTabs from '@site/src/components/OperatingSystemTabs';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import styles from './_steps.module.css';

export function Walkthrough({video, children}) {
  // Keep the recording beside its instructions when both fit, and below them on phones.
  const maxWidth = `max(18rem, ${76 * video.width / video.height}vh)`;
  return (
    <div className={styles.step}>
      <div>{children}</div>
      <div className={styles.player} style={{maxWidth}}>
        <RecordedVideo video={video} preload="none" showWatchLink />
      </div>
    </div>
  );
}

export function SettingsFile({children}) {
  return <div className={styles.settings}>{children}</div>;
}

export function UserSettingsPath({directory, filename}) {
  const windows = ['%USERPROFILE%', directory, filename].join('\\');
  const unix = ['~', directory, filename].join('/');
  const pathBlock = path => (
    <SettingsFile>
      <CodeBlock language="text" title="User settings">{path}</CodeBlock>
    </SettingsFile>
  );

  return (
    <OperatingSystemTabs queryString="os">
      <TabItem value="windows" label="Windows">
        <p>Paste this path in <strong>File name</strong> and click <strong>Open</strong>.</p>
        {pathBlock(windows)}
      </TabItem>
      <TabItem value="macos" label="macOS">
        <p>Press <strong>Cmd+Shift+G</strong>, paste this path and press <strong>Return</strong>. Click <strong>Open</strong>.</p>
        {pathBlock(unix)}
      </TabItem>
      <TabItem value="linux" label="Linux">
        <p>Press <strong>Ctrl+L</strong>, paste this path and click <strong>Open</strong>.</p>
        {pathBlock(unix)}
      </TabItem>
    </OperatingSystemTabs>
  );
}

export function Prompt({children}) {
  return <CodeBlock language="text" className={styles.prompt}>{children}</CodeBlock>;
}

export function ReadHeading() {
  return <Prompt>Read index.html. Reply with just the exact text inside the h1 element. Use Read only. Do not edit any files.</Prompt>;
}
