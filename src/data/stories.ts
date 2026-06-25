export type StoryCategory =
  | "Finland"
  | "Sri Lanka"
  | "University Life"
  | "Technology"
  | "Research"
  | "Travel"
  | "Personal Growth";

export interface Story {
  slug: string;
  title: string;
  excerpt: string;
  category: StoryCategory;
  readingTime: string;
  date: string; // ISO
  cover: string;
  featured?: boolean;
  /** Body is an array of paragraphs (and headings prefixed with "## "). */
  body: string[];
}

export const storyCategories: StoryCategory[] = [
  "Finland",
  "Sri Lanka",
  "University Life",
  "Technology",
  "Research",
  "Travel",
  "Personal Growth",
];

// Placeholder images use picsum (always works). Swap `cover` for your own
// /public photos or an images.unsplash.com URL whenever you like.
const img = (seed: string, w = 1280, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const stories: Story[] = [
  {
    slug: "from-sri-lanka-to-finland",
    title: "From Sri Lanka to Finland: My Journey as an International Student",
    excerpt:
      "Trading 30°C afternoons for a country where the snow squeaks underfoot — and what that 6,000-mile move actually taught me.",
    category: "Personal Growth",
    readingTime: "6 min",
    date: "2025-09-12",
    cover: img("journey-north"),
    featured: true,
    body: [
      "I grew up roughly six degrees north of the equator, where the year has two seasons — warm and warmer — and the ocean is never more than an hour away. Moving to Finland meant relocating to the sixty-first parallel, a place where winter days can be shorter than a working shift and the light arrives sideways, low and gold, for most of the season.",
      "The distance on a map is about 9,000 kilometres. The distance in everyday life is harder to measure.",
      "## The first week",
      "Nothing prepares you for the silence. Public transport runs on time and almost without conversation. People give each other space on the pavement the way back home we give space only to strangers we distrust. It took me weeks to understand that this wasn't coldness — it was a different idea of respect.",
      "I learned to read the weather like a second language. I learned that 'dress in layers' is not advice but survival. I learned that a thermos of tea is a portable piece of home.",
      "## What stayed the same",
      "Curiosity travels well. So does the habit of paying attention. The same instinct that made me photograph fishermen on the southern coast at dawn now makes me photograph trams sliding through blue winter mornings in Tampere. The subjects changed; the looking did not.",
      "## What I'd tell the version of me at the airport",
      "Homesickness isn't a problem to solve — it's proof you have a home worth missing. Keep a record. Write things down, take the photo, send the long voice message. Two years from now those small files will be the bridge between who you were and who you're becoming.",
      "This whole site is, in a sense, that record.",
    ],
  },
  {
    slug: "day-in-the-life-tampere-masters",
    title: "A Day in the Life of a Master's Student at Tampere University",
    excerpt:
      "Lectures, lab sessions, a research stand-up, and a 9pm walk home under a sky that refuses to fully darken in summer.",
    category: "University Life",
    readingTime: "5 min",
    date: "2025-10-02",
    cover: img("tampere-campus"),
    featured: true,
    body: [
      "People imagine graduate study as either constant pressure or endless free time. The truth is rhythm. Here's an honest, unremarkable, completely representative Tuesday.",
      "## 08:10 — The commute",
      "A short tram ride across the city. In summer the lake is already bright; in winter it's the blue hour, that long Nordic dusk-at-dawn that makes everyone look like they're in a film. I usually read or just watch the light.",
      "## 09:00 — Lectures",
      "Machine learning systems this term. The teaching here is discussion-first; professors expect you to argue, to bring a counter-example, to say 'I don't follow' out loud. It was uncomfortable at first and is now my favourite part.",
      "## 12:30 — Lunch, the student way",
      "Subsidised campus lunch is a genuinely good deal and a genuinely good social anchor. You end up sitting with people from six countries and four disciplines, and half my best project ideas started at that table.",
      "## 14:00 — Research block",
      "Two or three focused hours on my research assistant work — usually data wrangling, a model run, or writing up results. I protect this time fiercely.",
      "## 18:00 — Make something",
      "Evenings are for the creative half of my life: editing photos, cutting a short video, or drafting a piece for this journal. Balancing the engineer and the storyteller is the whole point.",
      "## 21:00 — Home",
      "In June the sky is still glowing. I walk the long way back, because in a few months it will be dark by three and I'm learning to store the light while I can.",
    ],
  },
  {
    slug: "why-i-chose-software-web-cloud",
    title: "Why I Chose Software, Web and Cloud",
    excerpt:
      "Not because of the salaries or the hype — because it's the closest thing we have to building with pure imagination.",
    category: "Technology",
    readingTime: "5 min",
    date: "2025-08-20",
    cover: img("software-cloud"),
    featured: true,
    body: [
      "I get asked why I chose this field, and the honest answer has nothing to do with trends. It's that software is the rare discipline where the gap between an idea and a working thing can be a single evening.",
      "## From curiosity to craft",
      "It started with small web pages that did almost nothing and felt like magic anyway. The magic never wore off — it just got more demanding. The web taught me to think about people on the other side of the screen. The cloud taught me to think about scale, cost, and what happens at 3am when something breaks.",
      "## Why the web specifically",
      "The web is the most accessible canvas humans have ever built. No install, no gatekeeper, one URL and you're in front of anyone on earth. As someone who also tells stories, that reach is intoxicating.",
      "## Why the cloud",
      "Because real systems live in messy conditions — uneven traffic, flaky networks, data that grows faster than your plans. Designing for that taught me a kind of humility that, oddly, made me a better creative person too. You stop assuming the happy path.",
      "## The thread to everything else",
      "Engineering and storytelling aren't separate hobbies for me. Both are about structure: deciding what to show, what to hide, and the order a person experiences things. A good architecture diagram and a good photo essay are solving the same problem.",
    ],
  },
  {
    slug: "exploring-tampere-first-impressions",
    title: "Exploring Tampere: A Student's First Impressions",
    excerpt:
      "Industrial brick, two lakes, sauna culture, and the friendliest 'unfriendly' city I've ever lived in.",
    category: "Finland",
    readingTime: "4 min",
    date: "2025-09-28",
    cover: img("tampere-city"),
    body: [
      "Tampere sits on an isthmus between two lakes, with rapids running straight through the centre. The old red-brick factories haven't been torn down — they've been turned into museums, cafés, cinemas. The city wears its history instead of hiding it.",
      "## The rapids",
      "The Tammerkoski rapids are the spine of the city. You cross them constantly, and the sound of moving water becomes a background you stop noticing until you leave. The first time I saw them lit up at night I just stood on the bridge for ten minutes.",
      "## Sauna, properly",
      "Tampere calls itself the sauna capital of the world and means it. The public saunas are an education — not in heat, but in how a society relaxes together. You go in a stranger and come out, somehow, slightly less of one.",
      "## The quiet that isn't cold",
      "First impression: reserved. Second impression: deeply kind. Ask for genuine help and you'll get genuine help — just without the small talk. For someone learning the city, that directness turned out to be a gift.",
    ],
  },
  {
    slug: "behind-the-scenes-research-assistant",
    title: "Behind the Scenes of Research Assistant Life",
    excerpt:
      "The unglamorous, deeply satisfying reality of academic research: 5% breakthroughs, 95% careful, stubborn work.",
    category: "Research",
    readingTime: "6 min",
    date: "2025-11-05",
    cover: img("research-lab"),
    body: [
      "Research from the outside looks like eureka moments. Research from the inside looks like a spreadsheet that won't behave and a model that confidently learns the wrong thing.",
      "## What I actually do",
      "My work sits at the intersection of data engineering and applied machine learning. On a given week that means cleaning messy real-world data, building pipelines so experiments are reproducible, running models, and — the most underrated skill — writing down exactly what I did so future-me isn't furious with past-me.",
      "## The discipline of doubt",
      "Good research is professionalised doubt. Every promising result gets the question: what's the boring explanation? Is the model genuinely smart, or did the data leak the answer? Most of the job is ruling out the boring explanations until only the interesting one survives.",
      "## Why I love it",
      "Because it's honest. The data doesn't care how clever your hypothesis sounds. There's something clarifying about working in a field that will tell you, plainly, when you're wrong — and occasionally, quietly, when you're onto something real.",
      "## The crossover",
      "Documenting research made me a better writer. Visualising results made me a better designer. The lab is sharpening the same tools I use to tell stories everywhere else on this site.",
    ],
  },
  {
    slug: "sri-lanka-through-my-lens",
    title: "Sri Lanka Through My Lens",
    excerpt:
      "Golden coastlines, misty hill country, wildlife at dawn, and the everyday street scenes I miss the most.",
    category: "Sri Lanka",
    readingTime: "5 min",
    date: "2025-07-15",
    cover: img("sri-lanka-coast"),
    featured: true,
    body: [
      "Before I photographed Finland, I photographed home. Sri Lanka taught me how to see — partly because the light there is almost aggressively generous, and partly because there's a story on every corner.",
      "## The coast at golden hour",
      "The southern coast around sunset is the closest thing I know to a guaranteed photograph. Fishing boats, long shadows, the sea going copper. You don't have to chase the moment; you just have to be ready when it arrives.",
      "## The hill country",
      "Inland and up, the temperature drops and the tea estates roll out in impossible green. Mornings come with mist that sits in the valleys like the whole landscape is still waking up. It's a completely different country two hours from the beach.",
      "## Wildlife, patiently",
      "The national parks taught me patience as a creative virtue. You wait, you stay quiet, and you accept that the best frame is the one the animal decides to give you. Most of wildlife photography is respectful waiting.",
      "## The streets",
      "But the photos I return to most aren't the postcards. They're the markets, the bus stops, the unstaged ordinary life. That's the Sri Lanka I carry north with me.",
    ],
  },
  {
    slug: "technology-and-creativity-storytelling",
    title: "How Technology and Creativity Shape My Storytelling",
    excerpt:
      "The same brain debugging a data pipeline at noon is colour-grading a sunset at midnight. Here's why that's not a contradiction.",
    category: "Technology",
    readingTime: "5 min",
    date: "2025-10-19",
    cover: img("tech-creativity"),
    body: [
      "There's a tired idea that you're either a 'logical' person or a 'creative' one. I've never met a real engineer or a real artist who fit that binary. Both jobs are about making deliberate choices under constraints.",
      "## Tools are not the story",
      "I use code, cameras, editing software, and AI tools every week. None of them are the point. They're instruments. A pipeline that processes thousands of images and a careful edit of a single photograph are both just ways of deciding what matters and removing what doesn't.",
      "## What engineering gives my creative work",
      "Systems thinking. When I plan a photo series or a video, I think in components, reusable pieces, and consistency — the same instincts I use building software. It's why a body of work feels coherent instead of random.",
      "## What creative work gives my engineering",
      "Empathy and narrative. Software is ultimately experienced by people, in sequence, emotionally. Years of thinking about how a viewer moves through a story make me build products that respect the person on the other side.",
      "## The honest synthesis",
      "I'm not an engineer who dabbles in art, or an artist who codes. I'm one person using whichever tool the story needs. This entire site is the proof of concept.",
    ],
  },
  {
    slug: "moving-abroad-taught-me-about-growth",
    title: "What Moving Abroad Taught Me About Growth",
    excerpt:
      "Growth isn't a highlight reel. It's the quiet, awkward, occasionally lonely work of becoming slightly more yourself.",
    category: "Personal Growth",
    readingTime: "5 min",
    date: "2025-12-01",
    cover: img("personal-growth"),
    body: [
      "Everyone tells you that moving abroad will 'change you'. Nobody quite explains that the change is mostly made of small, unglamorous moments you only recognise in hindsight.",
      "## Competence resets to zero",
      "At home I knew how everything worked — the buses, the slang, the social rules. Abroad, all of that resets. You become a beginner at ordinary life. It's humbling in a way that's genuinely good for you, even when it's exhausting.",
      "## Loneliness as a teacher",
      "There were quiet weeks, especially in the first winter. But sitting with that instead of running from it taught me what I actually value, who I actually miss, and how to be decent company to myself.",
      "## You build a new normal",
      "And then, slowly, it stops being foreign. You have a favourite café, a route home, people who text back. You realise you've grown not because you conquered anything dramatic, but because the unfamiliar quietly became home.",
      "## The real lesson",
      "Growth is rarely a triumphant montage. It's the willingness to be bad at things in public, to keep showing up, and to let a new place rewrite a few of your assumptions. I left as one version of myself. I'm still meeting the next one.",
    ],
  },
];

export const featuredStories = stories.filter((s) => s.featured);

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}
