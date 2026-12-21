export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  category: "academic" | "creative";
}

export const socialLinks: SocialLink[] = [
  {
    id: "google-scholar",
    label: "Google Scholar",
    handle: "Citations & Publications",
    url: "https://scholar.google.com/citations?user=jK-eUIgAAAAJ&hl=en",
    category: "academic",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Kabita Kundalia, PhD",
    url: "https://www.linkedin.com/in/kabita-kundalia-phd-ab0722128",
    category: "academic",
  },
  {
    id: "researchgate",
    label: "ResearchGate",
    handle: "Kabita Kundalia",
    url: "https://www.researchgate.net/profile/Kabita-Kundalia",
    category: "academic",
  },
  {
    id: "writers-pocket",
    label: "Writer's Pocket",
    handle: "Self-Published Author",
    url: "https://writerspocket.com/author/kkabita",
    category: "creative",
  },
  {
    id: "blog",
    label: "Distracted Physicist",
    handle: "Personal Blog",
    url: "https://distractedphysicisthere.blogspot.com",
    category: "creative",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@kkabita_",
    url: "https://www.instagram.com/kkabita_/",
    category: "creative",
  },
];
