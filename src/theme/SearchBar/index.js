import React, {useCallback} from 'react';
import SearchBar from '@theme-original/SearchBar';
import {useSearchCatalog} from '@site/src/components/KeywordSearch/useSearchCatalog';
import {groupModalResponse} from '@site/src/components/KeywordSearch/results.mjs';

export default function KeywordSearchBar(props) {
  const catalog = useSearchCatalog();
  // The adapter's transformItems callback omits the query. Use its client
  // hook so every response uses its own query, even when requests overlap.
  const transformSearchClient = useCallback(client => ({
    ...client,
    async search(...args) {
      return groupModalResponse(await client.search(...args), catalog, args[0]?.requests);
    },
  }), [catalog]);
  return <SearchBar {...props} transformSearchClient={transformSearchClient} resultBadgeKey="format" />;
}
