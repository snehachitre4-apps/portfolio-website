// Site-wide settings. Replace the TODO placeholders when the real values are ready.

export const site = {
  name: "Sneha's Workstation",
  tagline: 'Full-stack projects, grown from the things I love.',
  // Short line shown beside the name in the top bar on wide screens.
  motto: 'Where hobbies become software.',
  links: {
    // TODO: replace with Sneha's real profile URLs.
    github: 'https://github.com/snehachitre4-apps',
    linkedin: '#linkedin-coming-soon',
  },
  // TODO: replace the placeholder bio with Sneha's own words.
  about: {
    firstName: 'Sneha',
    paragraphs: [
      'Placeholder bio: a short paragraph about who I am, what I like to build and the kind of role I am looking for.',
      'Off the keyboard: acrylic painting, the night sky, origami, woodworking, the garden and martial arts.',
    ],
  },
  astronomyToolsUrl:
    import.meta.env.PUBLIC_ASTRONOMY_TOOLS_URL ?? 'https://snehachitre4-apps.github.io/astronomy-tools-new/',
} as const;
