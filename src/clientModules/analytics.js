import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import siteConfig from '@generated/docusaurus.config';
import {installAnalytics} from './site-analytics.mjs';

export default ExecutionEnvironment.canUseDOM && process.env.NODE_ENV === 'production'
  ? installAnalytics(window, siteConfig)
  : {};
