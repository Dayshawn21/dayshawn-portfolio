import { renderToString } from 'react-dom/server';
import App from './App';
import { projects } from './content';

export const pages = [
  {
    slug: '',
    title: 'Full-Stack, Forward Deployed & AI Engineer',
    description:
      'Dayshawn Terry, Houston software engineer with five years of production React and TypeScript. Explore full-stack projects in AI, scheduling and data engineering.',
  },
  ...projects.map(({ id, name, summary }) => ({ slug: id, title: name, description: summary })),
];

export function render(slug: string) {
  return renderToString(<App slug={slug} />);
}
