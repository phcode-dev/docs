import React from 'react';

import type { ExtractedLink } from './utils/ai';

export interface AnswerContentProps {
  links: ExtractedLink[];
  question: string;
}

/** Optional site content below a completed, cited answer in either chat UI. */
export const AnswerContentContext =
  React.createContext<React.ComponentType<AnswerContentProps> | null>(null);

export function AnswerContent(props: AnswerContentProps): React.JSX.Element | null {
  const Component = React.useContext(AnswerContentContext);
  return Component && props.links.length > 0 ? <Component {...props} /> : null;
}
