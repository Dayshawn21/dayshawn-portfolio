import { renderToString } from 'react-dom/server';
import App from './App';
import { projects } from './content';

export const pages = [
  {
    slug: '',
    title: 'Forward Deployed & Applied AI Engineering',
    description:
      'Dayshawn Terry, Houston software engineer with five years in enterprise healthcare. Explore independent AI, workflow and data engineering projects.',
  },
  ...projects.map(({ id, name, summary }) => ({ slug: id, title: name, description: summary })),
];

export function render(slug: string) {
  return renderToString(<App slug={slug} />);
}
