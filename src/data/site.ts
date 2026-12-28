// Site-wide settings: name, tagline, links and the About text.

export const site = {
  name: "Sneha's Workstation",
  tagline: 'Full-stack projects, grown from the things I love.',
  // Short line shown beside the name in the top bar on wide screens.
  motto: 'Where hobbies become software.',
  links: {
    github: 'https://github.com/snehachitre4-apps',
    linkedin: 'https://www.linkedin.com/in/sneha-chitre/',
  },
  // Shown under the "Hi, I'm Sneha" heading, so the text does not repeat the name.
  about: {
    firstName: 'Sneha',
    paragraphs: [
      'Some people garden to get away from their computers. I built a planner for it.',
      "I'm a full-stack engineer with 10+ years in IT and 3+ years in .NET Core and React for financial services. At Kansas City Life Insurance, I rebuilt a legacy proposal system in Next.js on .NET Core microservices.",
      "So far I've helped vegetables find good neighbors (Sun & Soil Planner), and I'm now teaching AI agents to live within their means (Burn Rate Tycoon). Next comes Socratic Dialectic, because the unexamined argument is not worth having. Socrates is said to have known only that he knew nothing. I write tests for much the same reason.",
      'Core stack: C#, ASP.NET Core, SQL Server, React, Next.js, Node.js and AWS.',
      'Off the keyboard: acrylic painting, sketching (anime and otherwise), the night sky, origami, woodworking, the garden and martial arts.',
    ],
  },
  astronomyToolsUrl:
    import.meta.env.PUBLIC_ASTRONOMY_TOOLS_URL ?? 'https://snehachitre4-apps.github.io/astronomy-tools-new/',
} as const;
