import React, {useCallback} from 'react';
import SearchBar from '@theme-original/SearchBar';
import {useSearchCatalog} from '@site/src/components/KeywordSearch/useSearchCatalog';
import {groupResults, modalItem} from '@site/src/components/KeywordSearch/results.mjs';

export default function KeywordSearchBar(props) {
  const catalog = useSearchCatalog();
  // The adapter's transformItems callback omits the query. Use its client
  // hook so every response uses its own query, even when requests overlap.
  const transformSearchClient = useCallback(client => ({
    ...client,
    async search(...args) {
      const response = await client.search(...args);
      const results = response.results.map(result => {
        if (!result.query || !result.hits?.every(hit => hit.hierarchy && hit.url)) return result;
        const groups = groupResults(result.hits.map(modalItem), result.query, catalog);
        const hits = groups.map(({item: {hit}, links}) => {
          if (!links.length) return hit;
          const format = links[0].guide ? 'With guide' : 'With video';
          return {...hit, format};
        });
        return {...result, hits};
      });
      return {...response, results};
    },
  }), [catalog]);
  return <SearchBar {...props} transformSearchClient={transformSearchClient} resultBadgeKey="format" />;
}
