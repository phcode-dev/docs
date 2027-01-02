import React, {useCallback} from 'react';
import {translate} from '@docusaurus/Translate';
import SearchBar from '@theme-original/SearchBar';
import translations from '@theme/SearchTranslations';
import {useSearchCatalog} from '@site/src/components/KeywordSearch/useSearchCatalog';
import {groupModalResponse} from '@site/src/components/KeywordSearch/results.mjs';

// Leave room for the query on phones and keep the full screen reader label.
const searchTranslations = {
  ...translations,
  modal: {
    ...translations.modal,
    searchBox: {
      ...translations.modal.searchBox,
      clearButtonTitle: translate({
        id: 'theme.SearchModal.searchBox.clearButtonShortTitle',
        message: 'Clear',
        description: 'Visible button that clears the search query',
      }),
    },
  },
};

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
  return (
    <SearchBar translations={searchTranslations} {...props}
      transformSearchClient={transformSearchClient} resultBadgeKey="format" />
  );
}
