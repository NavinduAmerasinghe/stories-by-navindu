export type PhotoCategory =
  | "Sri Lanka"
  | "Nature"
  | "Wildlife"
  | "Beaches"
  | "Mountains"
  | "Culture"
  | "Architecture"
  | "Travel";

export interface Photo {
  id: string;
  title: string;
  caption: string;
  category: PhotoCategory;
  location: string;
  ratio: "tall" | "wide" | "square";
  src: string;
  credit?: string;
}

export const photoCategories: PhotoCategory[] = [
  "Sri Lanka",
  "Nature",
  "Wildlife",
  "Beaches",
  "Mountains",
  "Culture",
  "Architecture",
  "Travel",
];

// All images are from Unsplash (images.unsplash.com) — real travel photography, non-AI-generated.
// Replace any URL with your own photos as your portfolio grows.
export const photos: Photo[] = [
  {
    id: "sigiriya",
    title: "Sigiriya Rock Fortress",
    caption: "An ancient rock fortress rising 200 metres above the jungle plains — a UNESCO World Heritage Site.",
    category: "Culture",
    location: "Sigiriya, Sri Lanka",
    ratio: "tall",
    src: "https://images.unsplash.com/photo-1546961342-ea5f60b193b8?auto=format&fit=crop&w=800&h=1100&q=80",
    credit: "Unsplash",
  },
  {
    id: "ella-bridge",
    title: "Nine Arch Bridge, Ella",
    caption: "A blue hill-country train crosses the iconic nine-arch viaduct through misty highland forest.",
    category: "Architecture",
    location: "Ella, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "mirissa-beach",
    title: "Mirissa Beach",
    caption: "A palm-fringed crescent of sand where the Indian Ocean meets the southern tip of the island.",
    category: "Beaches",
    location: "Mirissa, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "tea-plantations",
    title: "Nuwara Eliya Tea Plantations",
    caption: "Endless emerald terraces of tea cover the misty hill-country slopes above 1,800 metres.",
    category: "Nature",
    location: "Nuwara Eliya, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1540066019607-e5f69323a8dc?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "yala-elephant",
    title: "Yala National Park",
    caption: "A tusker pauses at dusk in one of Asia's most biodiverse and densely populated leopard habitats.",
    category: "Wildlife",
    location: "Yala National Park, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "galle-fort",
    title: "Galle Fort",
    caption: "The Dutch colonial lighthouse stands guard at the ocean's edge — 400 years of layered history.",
    category: "Architecture",
    location: "Galle, Sri Lanka",
    ratio: "square",
    src: "https://images.unsplash.com/photo-1588362951121-3ee319b018b2?auto=format&fit=crop&w=900&h=900&q=80",
    credit: "Unsplash",
  },
  {
    id: "temple-tooth",
    title: "Temple of the Tooth, Kandy",
    caption: "One of Buddhism's most sacred shrines, reflecting in the still waters of Kandy Lake at twilight.",
    category: "Culture",
    location: "Kandy, Sri Lanka",
    ratio: "square",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&h=900&q=80",
    credit: "Unsplash",
  },
  {
    id: "horton-plains",
    title: "Horton Plains — World's End",
    caption: "Standing at the plateau's edge where the land drops 880 metres straight down into the jungle.",
    category: "Mountains",
    location: "Horton Plains, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "udawalawe-herd",
    title: "Udawalawe National Park",
    caption: "A herd makes its evening procession across the open savannah as golden light fades behind the hills.",
    category: "Wildlife",
    location: "Udawalawe, Sri Lanka",
    ratio: "tall",
    src: "https://images.unsplash.com/photo-1564760290292-23272f6ef900?auto=format&fit=crop&w=800&h=1100&q=80",
    credit: "Unsplash",
  },
  {
    id: "adams-peak",
    title: "Adam's Peak / Sri Pada",
    caption: "Pilgrims have climbed this sacred mountain before dawn for over a thousand years to catch the sunrise shadow.",
    category: "Mountains",
    location: "Ratnapura District, Sri Lanka",
    ratio: "tall",
    src: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=800&h=1100&q=80",
    credit: "Unsplash",
  },
  {
    id: "colombo-skyline",
    title: "Colombo City",
    caption: "The port capital blends colonial-era streets with gleaming new towers — Sri Lanka's beating commercial heart.",
    category: "Sri Lanka",
    location: "Colombo, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1567018143085-c88b3ce0ddef?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "anuradhapura",
    title: "Anuradhapura Sacred City",
    caption: "The great white dagoba of Anuradhapura has anchored Sri Lankan Buddhism for over two thousand years.",
    category: "Culture",
    location: "Anuradhapura, Sri Lanka",
    ratio: "tall",
    src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&h=1100&q=80",
    credit: "Unsplash",
  },
  {
    id: "unawatuna",
    title: "Unawatuna Beach",
    caption: "A protected bay with calm turquoise water — one of those beaches that earns its postcard reputation.",
    category: "Beaches",
    location: "Unawatuna, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "polonnaruwa",
    title: "Polonnaruwa Ancient City",
    caption: "Low sun rakes across the stone ruins of a medieval kingdom — another UNESCO site hiding in plain sight.",
    category: "Architecture",
    location: "Polonnaruwa, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "yala-leopard",
    title: "Leopard, Yala",
    caption: "Sri Lanka has one of the world's highest leopard densities — patience at Yala almost always pays off.",
    category: "Wildlife",
    location: "Yala National Park, Sri Lanka",
    ratio: "square",
    src: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?auto=format&fit=crop&w=900&h=900&q=80",
    credit: "Unsplash",
  },
  {
    id: "knuckles-range",
    title: "Knuckles Mountain Range",
    caption: "Cloud forest cloaks the jagged peaks of the Knuckles — one of the island's last truly wild places.",
    category: "Mountains",
    location: "Matale District, Sri Lanka",
    ratio: "tall",
    src: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=800&h=1100&q=80",
    credit: "Unsplash",
  },
  {
    id: "dambulla-cave",
    title: "Dambulla Cave Temple",
    caption: "Thousands of years of devotion are carved and painted across the walls of these ancient cave shrines.",
    category: "Culture",
    location: "Dambulla, Sri Lanka",
    ratio: "square",
    src: "https://images.unsplash.com/photo-1625229413827-62e28e9c1bdf?auto=format&fit=crop&w=900&h=900&q=80",
    credit: "Unsplash",
  },
  {
    id: "trinco-beach",
    title: "Trincomalee Coastline",
    caption: "The east coast opens up in calm water and wide skies after the monsoon — uncrowded and unhurried.",
    category: "Beaches",
    location: "Trincomalee, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "colombo-street",
    title: "Colombo Street Life",
    caption: "Early morning in Colombo: tuk-tuks, street vendors, and the rhythm of a city that never quite slows down.",
    category: "Sri Lanka",
    location: "Colombo, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1610461888750-10bfc601b4a6?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
  {
    id: "ella-little-peak",
    title: "Little Adam's Peak, Ella",
    caption: "A short hike above Ella delivers one of the best valley views in the island — worth every step.",
    category: "Travel",
    location: "Ella, Sri Lanka",
    ratio: "wide",
    src: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1100&h=760&q=80",
    credit: "Unsplash",
  },
];
