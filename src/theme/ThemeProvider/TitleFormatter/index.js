import React from 'react';
import {TitleFormatterProvider} from '@docusaurus/theme-common/internal';
import {pageTitle} from '@site/src/pageTitle';

function formatTitle(params) {
  return pageTitle(params.title, params.defaultFormatter(params));
}

export default function TitleFormatter({children}) {
  return <TitleFormatterProvider formatter={formatTitle}>{children}</TitleFormatterProvider>;
}
