import { homepageProjects } from '../../lib/portfolio';

export { default } from '../index';

export function getStaticProps() {
  return { props: { projects: homepageProjects(true) } };
}
