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
  coverBg?: string;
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

const img = (seed: string, w = 1280, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const stories: Story[] = [
  {
    slug: "hervantajarvi-finnish-lake",
    title: "Hervantajärvi: A Quiet Escape into Finnish Nature",
    excerpt:
      "A peaceful lake near Tampere that reminded me how close nature is in Finland, even when you live in a city.",
    category: "Finland",
    readingTime: "4 min",
    date: "2025-10-15",
     cover: "/hervantajarvi.jpeg",
    coverBg: "/hervantajarvi.jpeg",
    featured: true,
    body: [
      "One of the things I love about living in Tampere is how quickly the city disappears into nature. Hervantajärvi is a perfect example of that. It is close enough to reach without a car, but once you arrive, it feels calm, quiet, and far away from everyday life.",

      "I visited Hervantajärvi with friends, and what stayed with me most was not one specific activity, but the feeling of slowing down. The lake was still, the forest was peaceful, and for a while nobody was rushing anywhere.",

      "## Getting there",

      "As an international student, I really appreciate places that are easy to reach by public transport. You do not need a car to visit Hervantajärvi. A tram and a short bus ride are usually enough, which makes it a realistic weekend escape rather than just a place you see on a map.",

      "## What makes it special",

      "Hervantajärvi is not the kind of place that tries to impress you loudly. Its beauty is simple: clean water, forest paths, quiet corners, and space to breathe. In summer and early autumn, it is a good place for walking, swimming, photography, or just spending time with friends.",

      "## Autumn by the lake",

      "Autumn is probably my favourite time to visit. The colours change quickly in Finland, and the forest around the lake turns into shades of yellow, orange, and brown. The air is cold enough to feel fresh, but not too harsh yet. For photography, the light and reflections around the lake are beautiful.",

      "## Winter changes everything",

      "In winter, the same lake becomes a completely different place. The water freezes, the forest becomes quiet, and the landscape feels almost unreal compared to Sri Lanka, where I grew up. Walking near a frozen lake is still something that feels new to me.",

      "Hervantajärvi reminded me that nature is not something separate from life in Finland. It is part of everyday life. Sometimes it is only a few tram stops away."
    ],
  },

  {
    slug: "from-sri-lanka-to-finland",
    title: "From Sri Lanka to Finland: My Journey as an International Student",
    excerpt:
      "Moving from Sri Lanka to Finland taught me about independence, culture, weather, silence, and starting again in a completely new environment.",
    category: "Personal Growth",
    readingTime: "6 min",
    date: "2025-09-12",
   cover: "/helsinki.jpeg",
    coverBg: "/helsinki.jpeg",
    featured: true,
    body: [
      "Moving from Sri Lanka to Finland was one of the biggest changes in my life. It was not just a change of country. It was a change of weather, culture, language, routine, food, social life, and even the way people communicate.",

      "Back home, life often feels warm, busy, and social. Finland felt different from the first day. The streets were quieter, people gave each other more space, and everything worked with a calm kind of order. At first, that silence felt strange. Later, I started to understand it differently.",

      "## The first days",

      "The first few days were full of small challenges. Finding the right bus, understanding supermarket labels, setting up university systems, learning how student housing works, and figuring out how to dress for Finnish weather all became part of the learning process.",

      "Even simple things felt new. Buying groceries, cooking alone, using public transport, and handling official documents made me realise how much independence you build when you move abroad.",

      "## Weather as a new experience",

      "Coming from Sri Lanka, Finnish weather was a major adjustment. The cold, the darkness in winter, and the long summer days were all completely new to me. I had heard people talk about winter before, but experiencing it yourself is different.",

      "The first winter taught me the importance of layers, good shoes, and patience. The summer taught me something else: how beautiful it feels when the sun stays up late and the whole city feels alive again.",

      "## University life in Finland",

      "Studying at Tampere University introduced me to a new academic culture. Here, students are expected to ask questions, work independently, discuss ideas, and take responsibility for their own learning. That was challenging at first, but it also helped me grow.",

      "Being surrounded by students from different countries also changed the way I see the world. You learn not only from lectures, but also from conversations during lunch, group projects, and everyday university life.",

      "## What I miss and what I gained",

      "Of course, I miss Sri Lanka: my family, the food, the weather, the ocean, and the familiar feeling of home. But moving abroad also gave me something important. It gave me confidence that I can adapt, learn, and build a life in a completely new place.",

      "This journey has not always been easy, but it has been meaningful. Finland is teaching me independence, discipline, and a different way of seeing life. Sri Lanka will always be home, but Tampere has slowly become part of my story too."
    ],
  },

  {
    slug: "day-in-the-life-tampere-masters",
    title: "A Day in the Life of a Master's Student at Tampere University",
    excerpt:
      "Balancing coursework, research, coding, and personal projects while experiencing student life in Tampere, Finland.",
    category: "University Life",
    readingTime: "5 min",
    date: "2025-10-02",
    cover: "/day-in-life-card.png",
    coverBg: "/day-in-life-bg.jpeg",
    featured: true,
    body: [
      "People often ask what a typical day looks like as a Master's student in Finland. The honest answer is that no two days are exactly the same. Some days are full of lectures and coursework, while others are focused on research, coding, meetings, or personal projects.",

      "Still, there is a rhythm to student life at Tampere University. It is a mix of independence, responsibility, learning, and trying to make progress one task at a time.",

      "## 08:00 — Starting the day",

      "Most mornings begin with checking emails, Teams messages, and my task list before heading to campus. Depending on the weather, I either take the tram or walk. During summer, the mornings are bright and peaceful. During winter, the streets are quieter, colder, and often covered with snow.",

      "## 09:00 — Lectures or research",

      "Some mornings start with lectures, while others begin with research assistant work. As a Research Assistant, I spend time exploring data pipelines, AI and MLOps tools, research papers, and practical ways to solve real-world problems through software and data.",

      "## 12:00 — Lunch with friends",

      "One thing I really appreciate about student life in Finland is the affordable campus lunch. It is not only about the food. It is also a good time to meet friends, talk with classmates, and have conversations with people from different countries and backgrounds.",

      "## 13:00 — Deep work",

      "The afternoon is usually my most focused time. This could mean writing code, debugging a pipeline, analysing data, preparing documentation, studying for coursework, or working on a project. I try to protect this time because it is when real progress usually happens.",

      "## 17:30 — Learning beyond the classroom",

      "University does not really end when lectures finish. Many evenings are spent working on personal projects, improving my portfolio, learning new technologies, or preparing for future career opportunities. I enjoy this part because it gives me space to experiment and build things on my own.",

      "## 20:30 — Time to unwind",

      "Whenever possible, I like to go for an evening walk around Tampere. In summer, the daylight stays late into the evening, which still feels special to me. After spending hours in front of a screen, walking helps me clear my mind.",

      "## Every day teaches something new",

      "What I enjoy most about this journey is that every day brings something different. Some days I am writing code, some days I am learning from lectures, and some days I am solving small research problems. Each experience helps me grow, not only as a software engineer, but also as a person."
    ],
  },





















  {
    slug: "why-i-chose-software-web-cloud",
    title: "Why I Chose Software, Web and Cloud",
    excerpt:
      "Not because it was the easiest path, but because I enjoy building technology that solves real problems and creates value for people.",

    category: "Technology",
    readingTime: "5 min",
    date: "2025-08-20",
    cover: "/edu.jpeg",
    coverBg: "/edu.jpeg",
    featured: true,

    body: [
      "People often ask me why I chose Software, Web and Cloud. The answer has never been about trends or salaries. I chose this field because I enjoy building things. There is something incredibly rewarding about starting with an idea and turning it into something that people can actually use.",

      "My interest began with simple websites. At the time they were basic, but seeing my own code come to life in a browser felt exciting. That curiosity eventually grew beyond web pages into understanding how software systems work behind the scenes.",

      "## Why the web",

      "The web fascinated me because it is one of the most accessible platforms ever created. With nothing more than a browser, someone anywhere in the world can use what you've built. That idea inspired me to keep learning and improving my skills.",

      "Building web applications also taught me an important lesson: software is not just about writing code. It's about solving problems and creating experiences that are simple, intuitive, and reliable for the people using them.",

      "## Why the cloud",

      "As I worked on larger projects, I realised that building an application is only one part of software engineering. Real systems need to scale, remain available, recover from failures, and handle increasing amounts of data.",

      "Learning cloud technologies completely changed how I approach software design. Instead of only asking whether something works, I began asking whether it would continue working under real-world conditions.",

      "## Looking ahead",

      "Today my interests extend beyond traditional software development into AI, MLOps, distributed systems, and cloud-native applications. These areas combine software engineering with data and intelligent systems, making them both technically challenging and incredibly exciting.",

      "Technology evolves every day, and that's exactly what keeps me motivated. There is always another problem to solve, another tool to learn, and another opportunity to build something meaningful."
    ],
  },

  {
    slug: "exploring-tampere-first-impressions",
    title: "Exploring Tampere: My First Impressions",
    excerpt:
      "Moving to Tampere introduced me to a city where nature, technology, and everyday life exist in perfect balance.",

    category: "Finland",
    readingTime: "4 min",
    date: "2025-09-28",
cover: "/eating.jpeg",
    coverBg: "/eating.jpeg",

    body: [
      "When I first arrived in Tampere, I didn't know what to expect. Everything felt different from Sri Lanka—the weather, the pace of life, the architecture, and even the silence. But over time, those differences became the reasons I enjoy living here.",

      "## A city between two lakes",

      "One of the first things I noticed was how closely the city is connected to nature. Tampere is surrounded by lakes, forests, and walking trails, yet everything you need is only a short tram ride away. It is a balance I had never experienced before.",

      "The city feels modern without losing its history. Old brick factory buildings now house cafés, restaurants, museums, and offices, giving Tampere a unique character that blends the past with the present.",

      "## Everyday life",

      "Public transport is reliable, cycling is common, and most daily errands can be done within a short distance. Life feels organised without feeling rushed. That has made adjusting to life here much easier as an international student.",

      "## Finnish culture",

      "At first, Finnish people seemed quiet and reserved compared to what I was used to in Sri Lanka. But over time I realised that kindness here is often shown through actions rather than words. Whenever I genuinely needed help, people were always willing to offer it.",

      "## Why Tampere feels like home",

      "Although Sri Lanka will always be home, Tampere has gradually become a place where I feel comfortable. Between university, friends, research, and exploring the city, I've built memories that make this place feel familiar.",

      "Looking back, moving here was one of the best decisions I've made. Every season has shown me a different side of the city, and each one has given me a new reason to appreciate living in Finland."
    ],
  },

  {
    slug: "behind-the-scenes-research-assistant",
    title: "Behind the Scenes of Life as a Research Assistant",
    excerpt:
      "Research is rarely about sudden breakthroughs. It's about curiosity, persistence, and making steady progress every day.",

    category: "Research",
    readingTime: "6 min",
    date: "2025-11-05",
    cover: img("research-lab"),

    body: [
      "Before becoming a Research Assistant, I imagined research as constantly discovering something new. In reality, research is a combination of learning, experimenting, documenting, and solving one problem after another.",

      "At Tampere University, my work focuses on AI, data engineering, and MLOps. A typical week might involve building data pipelines, processing traffic datasets, experimenting with machine learning workflows, or reading papers to understand how others have approached similar challenges.",

      "## Building before modelling",

      "One lesson I learned quickly is that successful AI projects depend heavily on data engineering. Before training a model, you first need reliable data pipelines, reproducible workflows, storage, documentation, and testing. That work may not always be visible, but it forms the foundation for everything that comes later.",

      "## Learning every day",

      "Research constantly pushes you outside your comfort zone. Some days I spend hours reading documentation or academic papers before writing a single line of code. Other days are filled with debugging, testing different approaches, or discussing ideas with the research team.",

      "## Collaboration matters",

      "Although research often requires focused individual work, collaboration is equally important. Discussions with supervisors and teammates frequently lead to new perspectives that I might not have considered on my own.",

      "## Why I enjoy it",

      "The best part of research is that learning never stops. Every challenge introduces a new concept, a new technology, or a different way of thinking. That continuous learning is exactly what makes research both rewarding and enjoyable.",

      "Being a Research Assistant has strengthened not only my technical skills but also my ability to think critically, communicate ideas clearly, and approach problems with patience."
    ],
  },
















  // {
  //   slug: "sri-lanka-through-my-lens",
  //   title: "Sri Lanka Through My Lens",
  //   excerpt:
  //     "The country I call home, captured through the places, people, and moments that made me fall in love with photography.",

  //   category: "Sri Lanka",
  //   readingTime: "5 min",
  //   date: "2025-07-15",
  //   cover: img("sri-lanka-coast"),
  //   featured: true,

  //   body: [
  //     "Long before I started photographing Finland, I was photographing Sri Lanka. Looking back, I realise that photography helped me notice details I might otherwise have missed. It taught me to slow down and appreciate everyday moments.",

  //     "## The coastline",

  //     "Growing up in Sri Lanka meant that beautiful beaches were never far away. Sunrise and sunset along the southern coast remain some of my favourite moments to photograph. Every evening looks slightly different, yet somehow equally beautiful.",

  //     "## The hill country",

  //     "The central highlands introduced me to another side of Sri Lanka. Tea plantations, misty mornings, winding roads, and cool weather create landscapes that feel completely different from the tropical coastline. Every visit feels like exploring a new country.",

  //     "## Wildlife and patience",

  //     "Wildlife photography taught me something valuable: patience. You cannot force nature to give you the perfect photograph. Sometimes you wait for hours, and sometimes the best moment lasts only a few seconds. That patience has surprisingly helped me in many other areas of life as well.",

  //     "## Everyday moments",

  //     "While famous landmarks are beautiful, I often enjoy photographing ordinary life even more. Street markets, fishermen returning home, colourful buses, local festivals, and everyday conversations tell stories that make Sri Lanka feel alive.",

  //     "Photography has become my way of preserving memories. Now that I live in Finland, those photographs remind me where I came from while encouraging me to keep discovering new places."
  //   ],
  // },

  // {
  //   slug: "technology-and-creativity-storytelling",
  //   title: "Technology Beyond the Classroom",
  //   excerpt:
  //     "Some of my biggest lessons haven't come from lectures, but from personal projects, photography, travel, and simply staying curious.",

  //   category: "Technology",
  //   readingTime: "5 min",
  //   date: "2025-10-19",
  //   cover: img("tech-creativity"),

  //   body: [
  //     "University provides a strong foundation, but I've learned that real growth often happens outside the classroom. Building personal projects, exploring new technologies, travelling, and even photography have all influenced the way I approach software engineering.",

  //     "## Learning by building",

  //     "Most of the technologies I use today were learned by building something practical. Whether it was creating a portfolio website, experimenting with cloud services, developing AI projects, or learning MLOps, I understood them far better through hands-on experience than by reading documentation alone.",

  //     "## Photography changed how I solve problems",

  //     "Photography may seem unrelated to software engineering, but it has taught me valuable skills. Composition, patience, attention to detail, and observation all translate surprisingly well into writing software. Both require you to notice small details that others might overlook.",

  //     "## Curiosity matters",

  //     "Technology changes constantly. Instead of trying to know everything, I try to remain curious. Every project introduces something unfamiliar, whether it's a new programming language, framework, cloud service, or research paper. That curiosity keeps learning enjoyable.",

  //     "## More than a degree",

  //     "My Master's degree has given me knowledge, but personal projects have given me confidence. Every application I build, every research project I join, and every challenge I overcome teaches me something that no lecture alone could provide.",

  //     "For me, technology is not simply a career. It is a continuous learning journey that extends far beyond university."
  //   ],
  // },

  // {
  //   slug: "moving-abroad-taught-me-about-growth",
  //   title: "What Moving Abroad Taught Me About Growth",
  //   excerpt:
  //     "Living in another country changed more than my location. It changed the way I think, learn, and see the world.",

  //   category: "Personal Growth",
  //   readingTime: "5 min",
  //   date: "2025-12-01",
  //   cover: img("personal-growth"),

  //   body: [
  //     "Moving abroad is exciting, but it also challenges you in ways you never expect. It is not only about adapting to a new country. It is about rebuilding your daily life from the ground up.",

  //     "## Becoming independent",

  //     "Simple tasks suddenly become learning experiences. Opening a bank account, understanding public transport, preparing meals, managing finances, and handling official paperwork all become part of everyday life. Those small responsibilities slowly build confidence.",

  //     "## Living outside your comfort zone",

  //     "There were moments when I missed home, especially during my first winter. I missed my family, Sri Lankan food, familiar conversations, and warm weather. Those moments reminded me how important home is, but they also taught me resilience.",

  //     "## Meeting people from around the world",

  //     "One of the best parts of studying abroad has been meeting people from different cultures. Conversations with classmates have introduced me to new perspectives, traditions, and ways of thinking that I would never have experienced otherwise.",

  //     "## Appreciating both homes",

  //     "Living in Finland has not made me love Sri Lanka any less. Instead, it has helped me appreciate both countries for different reasons. Sri Lanka will always be where I come from, while Finland has become the place where I continue to grow.",

  //     "Looking back, moving abroad has been one of the most challenging and rewarding decisions of my life. It has shaped not only my education and career, but also the person I am becoming."
  //   ],
  // },
];

export const featuredStories = stories.filter((s) => s.featured);

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

