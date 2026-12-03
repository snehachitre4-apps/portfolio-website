// Builds internal links that still work when the site is served from a sub-path
// (GitHub Pages serves this repo at /portfolio-website/). Pure: the base is passed in.

/** Joins the site base and a path: withBase('/portfolio-website/', 'projects/x/') -> '/portfolio-website/projects/x/'. */
export function withBase(base: string, path = ''): string {
  const head = base.endsWith('/') ? base : `${base}/`;
  return `${head}${path.replace(/^\/+/, '')}`;
}
