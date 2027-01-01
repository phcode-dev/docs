import {useMemo} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import videos from '@generated/phoenix-tutorial-media/default/search-videos.json';
import editions from '@generated/phoenix-search-tabs/default/editions.json';
import sidebar from '@generated/phoenix-search-tabs/default/sidebar.json';
import releases from '@generated/phoenix-search-tabs/default/releases.json';
import {createCatalog} from './results.mjs';

export function useSearchCatalog() {
  const url = useDocusaurusContext().siteConfig.url;
  return useMemo(() => createCatalog(videos, new URL(url).origin, editions, sidebar, releases), [url]);
}
