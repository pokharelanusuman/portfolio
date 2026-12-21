export const seedsGroupProfile = {
  name: "Seeds Group Private Limited",
  location: "Kathmandu, Nepal",
  website: "https://seeds-group.wasmer.app",
  description: "IT and software platforms for capital-constrained clients.",
} as const;

export const seedsGroupSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: seedsGroupProfile.name,
  url: seedsGroupProfile.website,
  description: seedsGroupProfile.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  founder: {
    "@type": "Person",
    name: "Anusuman Pokharel",
    url: "https://anusuman.com.np",
  },
};
