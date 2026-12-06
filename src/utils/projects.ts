import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Proyectos visibles: en producción solo los publicados; en local también los borradores. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) =>
    import.meta.env.PROD ? data.status === 'published' : true,
  );
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.data.featured);
  return featured.length > 0 ? featured : projects.slice(0, 2);
}

export const projectHref = (project: Project) => `/proyectos/${project.id}/`;
