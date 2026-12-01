// Site-wide settings. Replace the TODO placeholders when the real values are ready.

export const site = {
  name: "Sneha's Workstation",
  // TODO: tagline to come.
  tagline: 'Tagline coming soon.',
  links: {
    // TODO: replace with Sneha's real profile URLs.
    github: 'https://github.com/snehachitre4-apps',
    linkedin: '#linkedin-coming-soon',
  },
  astronomyToolsUrl:
    import.meta.env.PUBLIC_ASTRONOMY_TOOLS_URL ?? 'https://snehachitre4-apps.github.io/astronomy-tools-new/',
} as const;
