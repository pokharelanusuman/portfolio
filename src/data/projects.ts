export interface Project {
  slug: string;
  title: string;
  category: "Client work" | "Technical exploration";
  summary: string;
  overview: string;
  technologies: string[];
  references?: string[];
}

export const projects: Project[] = [
  {
    slug: "freelance-web-portals",
    title: "Freelance web portals",
    category: "Client work",
    summary:
      "Freelance web portal development using PHP, Laravel, MySQL, and cPanel, with references including CIDS, Hub4growth, and Vector Private Ltd.",
    overview:
      "Freelance web development has included PHP and Laravel applications backed by MySQL, with cPanel used for portal hosting and management.",
    technologies: ["PHP", "Laravel", "MySQL", "cPanel"],
    references: ["CIDS", "Hub4growth", "Vector Private Ltd"],
  },
  {
    slug: "quantitative-research",
    title: "Pine Script & quantitative research",
    category: "Technical exploration",
    summary:
      "Exploring Pine Script v5/v6 and quantitative backtesting ideas for NEPSE and cryptocurrency markets as a personal technical interest.",
    overview:
      "An area of technical interest focused on Pine Script v5/v6 and quantitative backtesting in the context of NEPSE and cryptocurrency markets.",
    technologies: ["Pine Script v5/v6", "NEPSE", "Cryptocurrency"],
  },
  {
    slug: "local-ai-and-image-workflows",
    title: "Local AI & image workflows",
    category: "Technical exploration",
    summary:
      "Exploring local language-model and image-generation workflows using tools such as Ollama and Draw Things as a personal technical interest.",
    overview:
      "Personal exploration of local language-model and image-generation workflows, including tools such as Ollama and Draw Things.",
    technologies: ["Ollama", "Draw Things", "Local LLMs", "Image generation"],
  },
  {
    slug: "roblox-luau-games",
    title: "Casual games with Roblox Luau",
    category: "Technical exploration",
    summary:
      "Casual game development is a technical interest, with exploration of Roblox Luau for scripting small interactive game experiences.",
    overview:
      "A game-development interest centered on casual experiences and the Luau scripting language used with Roblox.",
    technologies: ["Roblox", "Luau"],
  },
];
