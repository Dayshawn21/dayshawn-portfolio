import { renderToString } from 'react-dom/server';
import App from './App';
import { projects, rolePages } from './content';

export const pages = [
  {
    slug: '',
    path: '/',
    type: 'website' as const,
    title: 'Full-Stack, Forward Deployed & AI Engineer',
    cardSubtitle: '',
    description:
      'Dayshawn Terry, Houston software engineer with five years of production React and TypeScript. Explore full-stack projects in AI, scheduling and data engineering.',
  },
  ...projects.map(({ id, name, summary }) => ({
    slug: id,
    path: `/projects/${id}/`,
    type: 'article' as const,
    title: name,
    cardSubtitle: 'Engineering case study',
    description: summary,
  })),
  ...rolePages.map(({ slug, metaTitle, metaDescription }) => ({
    slug: '',
    roleSlug: slug,
    path: `/for/${slug}/`,
    type: 'website' as const,
    title: metaTitle,
    cardSubtitle: 'Role-focused portfolio view',
    description: metaDescription,
  })),
];

export function render(slug: string, roleSlug?: string) {
  return renderToString(<App slug={slug} roleSlug={roleSlug} />);
}
