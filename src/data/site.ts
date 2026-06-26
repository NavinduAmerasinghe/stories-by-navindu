export const site = {
  name: "Navindu Stories",
  author: "Navindu Amerasinghe",
  // Used for SEO/canonical/sitemap. Change to your real domain after deploy.
  url: "https://navindu-stories.vercel.app",
  tagline: "Stories through Technology, Travel & Creativity",
  description:
    "A visual journal of student life, research, travel, photography, and personal growth — from Sri Lanka to Finland. Personal storytelling portfolio of Navindu Amerasinghe.",
  roles: [
    "Software Engineer",
    "Research Assistant",
    "Master's Student · Tampere University",
    "Content Creator",
    "Writer",
    "Photographer",
  ],
  email: "navinduamerasinghe@gmail.com", // placeholder — replace with your real email
  socials: {
    instagram: "https://instagram.com/your-handle",
    linkedin: "https://www.linkedin.com/in/navindu-amerasinghe/",
    github: "https://github.com/NavinduAmerasinghe",
    youtube: "https://youtube.com/@your-handle",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Stories", href: "/stories" },
    { label: "Photography", href: "/photography" },
    // { label: "Contact", href: "/contact" },
  ],
  // The thread that runs through the whole site: a real journey north.
  journey: {
    from: { place: "Sri Lanka", lat: "06°N" },
    to: { place: "Finland", lat: "61°N" },
  },
};

export type Site = typeof site;
