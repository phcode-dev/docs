import React, {lazy, Suspense} from 'react';
import {AnswerContentContext} from '@docsearch/react/answerContent';

const TutorialVideoAnswer = lazy(() =>
  import('@site/src/components/SearchPageAskAi/TutorialVideoAnswer')
    // A stale or offline browser can still read the answer and open its citations.
    .catch(() => ({default: () => null})),
);

function AnswerContent(props) {
  return <Suspense fallback={null}><TutorialVideoAnswer {...props} /></Suspense>;
}

export default function Root({children}) {
  return <AnswerContentContext.Provider value={AnswerContent}>{children}</AnswerContentContext.Provider>;
}
