import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Create a web page',
    Svg: require('@site/static/img/meetPhoenixG1.svg').default,
    description: (
      <>
        <Link to="/docs/quick-start-project#open-folder">Edit a practice page in Phoenix Code</Link>{' '}
        and see your changes in Live Preview. Or{' '}
        <Link to="/docs/quick-start-project#create-a-html-project">start a new HTML project</Link>.
      </>
    ),
  },
  {
    title: 'Get Phoenix Code',
    Svg: require('@site/static/img/allSystems.svg').default,
    description: (
      <>
        <Link to="/docs/intro">Install the desktop app</Link> or{' '}
        <Link to="/docs/intro#use-it-in-the-browser">use the web editor</Link>.
        Students and teachers can <Link to="/docs/phoenix-pro-school">check eligibility for free Phoenix Pro</Link>.
      </>
    ),
  },
  {
    title: 'Explore the editor',
    Svg: require('@site/static/img/rocket.svg').default,
    description: (
      <>
        <Link to="/docs/Features/Live%20Preview">See your edits in Live Preview</Link>.
        {' '}Set up <Link to="/docs/Pro%20Features/ai-setup">Claude Code</Link> or{' '}
        <Link to="/docs/Pro%20Features/set-up-codex">Codex</Link>.{' '}
        <Link to="/docs/what-is-phoenix-code#free-vs-pro">Compare Pro and Community</Link>.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} aria-hidden="true" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h2">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
