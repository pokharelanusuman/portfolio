import { seedsGroupProfile } from "./seedsGroup";

export const cvProfile = {
  name: "Anusuman Pokharel",
  location: "Jadibuti/Narephat, Kathmandu, Nepal",
  previousLocation: "Dubai, UAE",
  title: "Founder and Software Developer",
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: cvProfile.name,
  url: "https://anusuman.com.np/cv",
  jobTitle: cvProfile.title,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressRegion: "Bagmati",
    addressCountry: "NP",
  },
  worksFor: {
    "@type": "Organization",
    name: seedsGroupProfile.name,
    url: seedsGroupProfile.website,
  },
};

export const experience = [
  {
    category: "Current venture",
    title: "Founder",
    organization: `${seedsGroupProfile.name} · Kathmandu, Nepal`,
    description:
      "Building IT and software platforms for capital-constrained clients. The venture focuses on practical digital solutions that fit client needs and resources.",
    link: {
      href: seedsGroupProfile.website,
      label: "Visit Seeds Group",
    },
  },
  {
    category: "Information technology",
    title: "IT Officer & Network Support Officer",
    organization: "Lotse",
    description:
      "Supported LAN/WAN connectivity, routers, and IP CCTV, alongside SMTP, IMAP, and POP3 email services. Troubleshot operating systems and computer hardware.",
  },
  {
    category: "Web development",
    title: "Freelance Web Developer",
    organization: "Client and portal projects",
    description:
      "Developed web portals with PHP, Laravel, and MySQL, including CIDS, Hub4growth, and work for Vector Private Ltd. Deployed and maintained sites through cPanel.",
  },
  {
    category: "E-commerce operations",
    title: "Order fulfillment operations",
    organization: "InstaShop · TASC Outsourcing",
    description:
      "Worked with e-commerce order fulfillment workflows, coordinating the steps involved in processing customer orders.",
  },
  {
    category: "Travel and client operations",
    title: "Travel and client operations",
    organization: "Yeti Airlines · Thamel",
    description: "Supported travel-related and client-facing operations in Thamel.",
  },
];

export const skills = [
  {
    category: "Software development",
    items: ["Python", "Flask", "SQLite", "SQLAlchemy", "JavaScript", "HTML", "CSS", "PHP", "Laravel", "MySQL"],
  },
  {
    category: "IT and infrastructure",
    items: ["LAN/WAN", "Routers", "IP CCTV", "SMTP", "IMAP", "POP3", "Operating systems", "Hardware troubleshooting"],
  },
  {
    category: "Tools and interests",
    items: ["Git", "Nmap", "Screaming Frog", "Pine Script v5/v6", "NEPSE and crypto backtesting", "Ollama", "Draw Things", "Roblox Luau"],
  },
];
