export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  location: string;
  year: string;
  category: "portrait" | "conference" | "excursion";
  width: number;
  height: number;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "prague-vysehrad",
    src: "/assets/portraits/prague-vysehrad-2025.jpg",
    caption: "Vyšehrad, Prague, 2025",
    location: "Prague, Czech Republic",
    year: "2025",
    category: "portrait",
    width: 1280,
    height: 1580,
  },
  {
    id: "kolkata-2024",
    src: "/assets/portraits/kolkata-india-2024.jpg",
    caption: "Kolkata, India, 2024",
    location: "Kolkata, India",
    year: "2024",
    category: "portrait",
    width: 647,
    height: 799,
  },
  {
    id: "magurele-2025",
    src: "/assets/portraits/magurele-romania-2025.jpg",
    caption: "Magurele, Romania, 2025",
    location: "Magurele, Romania",
    year: "2025",
    category: "portrait",
    width: 960,
    height: 1191,
  },
  {
    id: "npa-xii",
    src: "/assets/research/npa-xii-conference.jpg",
    caption: "NPA-XII",
    location: "Cluj-Napoca, Romania",
    year: "2026",
    category: "conference",
    width: 1280,
    height: 794,
  },
  {
    id: "presentation",
    src: "/assets/research/presentation.jpg",
    caption: "Presentation",
    location: "Conference Oral Presentation",
    year: "2026",
    category: "conference",
    width: 1199,
    height: 771,
  },
  {
    id: "cheile-turzii",
    src: "/assets/research/cheile-turzii-excursion.jpg",
    caption: "Excursion to Cheile Turzii, Romania",
    location: "Cheile Turzii, Romania",
    year: "2026",
    category: "excursion",
    width: 1280,
    height: 807,
  },
  {
    id: "conference-social",
    src: "/assets/research/conference-social-activities.jpg",
    caption: "Conference Social Activities",
    location: "Cluj-Napoca, Romania",
    year: "2026",
    category: "conference",
    width: 1280,
    height: 828,
  },
];

export interface BeyondAcademicsItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  links?: { label: string; url: string }[];
  note?: string;
}

export const beyondAcademics: BeyondAcademicsItem[] = [
  {
    id: "writing",
    title: "Writing beyond academics",
    subtitle: "A poet in leisure",
    image: "/assets/writing/self-published-book.jpg",
    links: [
      { label: "Self Published", url: "https://writerspocket.com/author/kkabita" },
      { label: "Blog", url: "https://distractedphysicisthere.blogspot.com" },
      { label: "Poetry on Instagram", url: "https://www.instagram.com/kkabita_/" },
    ],
  },
  {
    id: "books-movies",
    title: "Books and Movies",
    subtitle: "Books and cinema that inspires me",
    image: "/assets/gallery/books-and-movies.jpg",
    links: [
      {
        label: "Curated Reading List on Fable",
        url: "https://fable.co/list/7df912d9-16f3-47f5-b1ce-f5f1a3f1e250/share",
      },
    ],
  },
  {
    id: "wandering",
    title: "Wandering around",
    subtitle: "Places I have visited",
    image: "/assets/gallery/wandering-around.jpg",
    note: "Photojournal & travel notes",
  },
  {
    id: "creativity",
    title: "Creativity for survival",
    subtitle: "Everything else that's beautiful",
    image: "/assets/gallery/creativity-for-survival.jpg",
    note: "Art, craft & quiet reflections",
  },
];

export const bookAndMovieCovers = Array.from({ length: 16 }, (_, i) => ({
  id: `cover-${i + 1}`,
  src: `/assets/books/item-${i + 1}.jpg`,
  type: i < 12 ? ("Book" as const) : ("Cinema / Series" as const),
}));
