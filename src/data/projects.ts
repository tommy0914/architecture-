export type ProjectCategory = "Residential" | "Commercial" | "Urban Design";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  image: {
    src: string;
    alt: string;
  };
  year?: string;
  location?: string;
  href?: string; // optional: link to case study / external page
  featured?: boolean;
};

export const PROJECT_CATEGORIES: readonly ["All", ...ProjectCategory[]] = [
  "All",
  "Residential",
  "Commercial",
  "Urban Design",
] as const;

export const PROJECTS: readonly Project[] = [
  {
    id: "zenith-tower",
    title: "The Zenith Tower",
    category: "Commercial",
    image: {
      src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop",
      alt: "High-rise commercial tower exterior",
    },
    year: "2024",
    location: "Lagos",
    featured: true,
  },
  {
    id: "emerald-residency",
    title: "Emerald Residency",
    category: "Residential",
    image: {
      src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
      alt: "Modern residential building with greenery",
    },
    year: "2023",
    location: "Abuja",
    featured: true,
  },
  {
    id: "urban-hub",
    title: "Urban Hub",
    category: "Urban Design",
    image: {
      src: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=2010&auto=format&fit=crop",
      alt: "City street with urban design elements",
    },
    year: "2023",
    location: "Ibadan",
  },
  {
    id: "skyline-penthouse",
    title: "Skyline Penthouse",
    category: "Residential",
    image: {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
      alt: "Luxury penthouse living space interior",
    },
    year: "2022",
  },
  {
    id: "tech-innovation-center",
    title: "Tech Innovation Center",
    category: "Commercial",
    image: {
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
      alt: "Modern office interior for innovation center",
    },
    year: "2022",
  },
  {
    id: "coastal-retreat",
    title: "Coastal Retreat",
    category: "Residential",
    image: {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
      alt: "Coastal residential home with large windows",
    },
    year: "2021",
  },
];

