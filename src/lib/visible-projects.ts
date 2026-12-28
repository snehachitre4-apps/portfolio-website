// The only way pages and components load projects, so a hidden project never reaches the built site.
import { getCollection } from 'astro:content';

export const getVisibleProjects = () => getCollection('projects', ({ data }) => !data.hidden);
