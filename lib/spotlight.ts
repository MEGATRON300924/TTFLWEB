export type SpotlightArticle = {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  readTime: string;
  paragraphs: string[];
  linkLabel?: string;
  externalUrl?: string;
  featureUrl?: string;
  logoPath?: string;
};

export const spotlightArticles: SpotlightArticle[] = [
  {
    slug: "introducing-max-ai-for-schools",
    category: "MAX AI for Schools",
    date: "December 23, 2026",
    title: "Introducing MAX AI for Schools",
    excerpt: "A dedicated educational AI experience designed to support schools, students and educators across the MAX AI Ecosystem.",
    readTime: "3 min read",
    logoPath: "/assets/max-ai-for-schools.svg",
    paragraphs: [
      "The Tron Forge Limited is introducing MAX AI for Schools, an education-focused initiative within the MAX AI Ecosystem.",
      "MAX AI for Schools is being developed to give educational institutions a dedicated environment for their communities, supporting student and educator access to AI-powered learning and productivity tools.",
      "The initiative is designed around institutional participation, with school onboarding and administration workflows that help institutions manage their presence and access.",
      "Read the full announcement from the MAX AI Ecosystem for more information about the initiative."
    ],
    linkLabel: "Read the article",
    externalUrl: "https://www.max-ai.name.ng/news/introducing-max-ai-for-schools",
    featureUrl: "https://www.max-ai.name.ng/news/introducing-max-ai-for-schools"
  },
  {
    slug: "ttfl-store-year-end-break-2026",
    category: "TTFL Store",
    date: "December 22, 2026",
    title: "TTFL Store announces its year-end break",
    excerpt: "A short year-end pause, a thank-you to the community, and a planned return on January 25, 2027.",
    readTime: "2 min read",
    paragraphs: [
      "TTFL Store is taking its scheduled year-end break. The Tron Forge Limited thanks everyone who shopped with the marketplace, supported its vendors, and shared promotions with the community throughout the year.",
      "The store is planned to return on January 25, 2027, with more features and improvements for the TTFL Store web experience.",
      "Until then, thank you for being part of the journey. We look forward to welcoming the community back in the new year."
    ],
    linkLabel: "Visit TTFL Store",
    externalUrl: "https://ttflstore.name.ng/"
  },
  {
    slug: "max-ai-for-schools-institutional-outreach",
    category: "MAX AI for Schools",
    date: "December 23, 2026",
    title: "Taking MAX AI for Schools to more institutions",
    excerpt: "TTFL is opening conversations with universities and technology-focused institutions about responsible AI access for students.",
    readTime: "3 min read",
    paragraphs: [
      "MAX AI for Schools is an educational initiative within the MAX AI Ecosystem, designed to give schools a dedicated environment for students and educators to access AI-powered learning and productivity tools.",
      "The Tron Forge Limited is reaching out to universities and other tertiary institutions to explore institutional partnerships, student onboarding, and controlled pilot programmes.",
      "These early conversations also help us understand how institutions manage student identity and official student email accounts. Our goal is to work with institutions on a practical, responsible approach to introducing AI in education.",
      "Institutions interested in discussing a potential collaboration can contact The Tron Forge Limited through its official website."
    ],
    linkLabel: "Explore MAX AI",
    externalUrl: "https://max-ai.name.ng/"
  },
  {
    slug: "inside-the-max-ai-ecosystem",
    category: "MAX AI Ecosystem",
    date: "December 23, 2026",
    title: "Inside the MAX AI Ecosystem: A connected product vision",
    excerpt: "A look at the broader vision behind MAX AI: useful products, connected experiences, and tools built around everyday needs.",
    readTime: "3 min read",
    paragraphs: [
      "The MAX AI Ecosystem is being developed as a connected family of AI-powered products and services under The Tron Forge Limited.",
      "Rather than treating AI as a single chat interface, the ecosystem brings together different experiences for communication, productivity, education, development, and connected digital workflows.",
      "The work is ongoing. Features and services are introduced as they are ready, with an emphasis on making each product useful, coherent, and accessible.",
      "Follow TTFL Spotlight for future product announcements, service updates, and behind-the-scenes progress from across the ecosystem."
    ],
    linkLabel: "Explore MAX AI",
    externalUrl: "https://max-ai.name.ng/"
  }
];
