import {useMemo} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import videos from '@generated/phoenix-tutorial-media/default/search-videos.json';
import {createCatalog} from './results.mjs';

export function useSearchCatalog() {
  const {siteConfig: {url}} = useDocusaurusContext();
  return useMemo(() => createCatalog(videos, new URL(url).origin), [url]);
}
