import type { Project } from "../types";

/**
 * Projects that are part of the portfolio build itself. Keeping these entries
 * in source makes the public project archive useful before the production
 * database has been populated through the admin screen.
 */
export const curatedProjects: Project[] = [
  {
    id: 9005,
    title: "LAZULA Real Estate Platform",
    description:
      "A multi-tenant real estate platform that brings a team's CRM, lead intake, texting and email, follow-up plans, MLS listings, transactions, and public websites into one Laravel and Vue system.",
    image: "/images/projects/lazula-today.jpg",
    images: [
      { id: 900501, project_id: 9005, image: "/images/projects/lazula-today.jpg", caption: "Today screen with the calls, tasks, and leads that need attention (demo data)" },
      { id: 900502, project_id: 9005, image: "/images/projects/lazula-contact.jpg", caption: "Contact page with one timeline of calls, texts, emails, and notes (demo data)" },
      { id: 900503, project_id: 9005, image: "/images/projects/lazula-people.jpg", caption: "Contacts list with stages, owners, and filters (demo data)" },
      { id: 900504, project_id: 9005, image: "/images/projects/lazula-mobile.jpg", caption: "The CRM on a phone (demo data)" },
    ],
    category: "Software Development",
    technologies:
      "Laravel 13, PHP 8.4, Vue 3, Inertia, TypeScript, Tailwind CSS, MySQL/MariaDB, Redis, Laravel Fortify, Laravel Passport, Laravel MCP, Telnyx, Postmark, Google OAuth, Google Calendar, MLS Grid, Cloudflare R2, Claude API, OpenAI API, PHPUnit, Vitest, Linux VPS",
    featured: 1,
    published: 1,
  },
  {
    id: 9006,
    title: "MoveMuncie Real Estate Website",
    description:
      "The public home search website of The ORR Home Selling Team in Muncie, Indiana, built on LAZULA with MLS listings, plain-language and map search, monthly payment estimates, home comparison, and lead capture into the team's CRM.",
    image: "/images/projects/movemuncie-home.jpg",
    images: [
      { id: 900601, project_id: 9006, image: "/images/projects/movemuncie-home.jpg", caption: "Home page with plain-language home search (local build)" },
      { id: 900602, project_id: 9006, image: "/images/projects/movemuncie-search.jpg", caption: "Home search with filters and a map (sample listings)" },
      { id: 900603, project_id: 9006, image: "/images/projects/movemuncie-payment.jpg", caption: "Monthly payment calculator on a home's page (sample listing)" },
      { id: 900604, project_id: 9006, image: "/images/projects/movemuncie-mobile.jpg", caption: "Home search on a phone (sample listings)" },
    ],
    category: "Web Development",
    technologies:
      "Laravel, PHP, Blade, TypeScript, Tailwind CSS, Leaflet, MySQL/MariaDB, Redis, MLS Grid API, Cloudflare, Cloudflare R2, Schema.org, PHPUnit, Vitest",
    live_url: "https://movemuncie.com/",
    featured: 1,
    published: 1,
  },
  {
    id: 9003,
    title: "FitQuest",
    description:
      "A mobile fitness app that turns home bodyweight workouts into a game. The phone camera and Google ML Kit pose detection count reps and check form in real time with spoken feedback. Workouts earn points, levels, streaks, and achievements, while friends, activity feeds, and shared challenges help users stay engaged.",
    image: "/images/projects/fitquest-home.png",
    images: [
      { id: 900301, project_id: 9003, image: "/images/projects/fitquest-login.png", caption: "FitQuest welcome and login" },
      { id: 900302, project_id: 9003, image: "/images/projects/fitquest-home.png", caption: "Home dashboard, workout activity, points, and streaks" },
      { id: 900303, project_id: 9003, image: "/images/projects/fitquest-exercises.png", caption: "Exercise library with 13 bodyweight movements" },
      { id: 900304, project_id: 9003, image: "/images/projects/fitquest-rewards.png", caption: "Rewards, levels, and workout achievements" },
      { id: 900305, project_id: 9003, image: "/images/projects/fitquest-social.png", caption: "Community, friends, activity, and challenges" },
    ],
    category: "Mobile Development",
    technologies:
      "React Native 0.81, Expo SDK 54, TypeScript, Expo Router, Zustand, React Context, AsyncStorage, Axios, react-native-vision-camera, Google ML Kit Pose Detection, Kotlin, Expo Speech, Expo Audio, Expo Haptics, react-native-svg, Expo Linear Gradient, @expo/vector-icons, Python, Flask, Flask-SQLAlchemy, SQLAlchemy 2, Flask-JWT-Extended, Flask-CORS, python-dotenv, SQLite, MySQL, PyMySQL, Gunicorn, Docker, Android Studio, Gradle, ESLint, Git",
    featured: 1,
    published: 1,
  },
  {
    id: 12,
    title: "Co Pacific Distributors",
    description:
      "A commercial kitchen equipment and parts website rebuilt from a static site into WordPress, with an editable 32-brand, 211-product catalog, instant search, customer request flows, technical SEO, and a verified Hostinger deployment.",
    image: "/images/projects/copacific-home.jpg",
    category: "Web Development",
    technologies:
      "WordPress, PHP, MySQL, Elementor, JavaScript, HTML, CSS, Yoast SEO, Contact Form 7, Flamingo, WP-CLI, Hostinger, SSH/SFTP, Puppeteer",
    live_url: "https://copacific.org/",
    featured: 1,
    published: 1,
    images: [
      {
        id: 90031,
        project_id: 12,
        image: "/images/projects/copacific-home.jpg",
        caption: "Responsive homepage and custom Co Pacific theme",
      },
      {
        id: 90032,
        project_id: 12,
        image: "/images/projects/copacific-parts.jpg",
        caption: "Parts hub with brand discovery, model search, and category filters",
      },
      {
        id: 90033,
        project_id: 12,
        image: "/images/projects/copacific-product.jpg",
        caption: "Product gallery, specifications, and parts-request actions",
      },
      {
        id: 90034,
        project_id: 12,
        image: "/images/projects/copacific-contact.jpg",
        caption: "Parts-request form with equipment details and photo upload",
      },
      {
        id: 90035,
        project_id: 12,
        image: "/images/projects/copacific-mobile.jpg",
        caption: "Mobile homepage with accessible navigation and quick contact actions",
      },
    ],
  },
  {
    id: 9001,
    title: "AgriGOV Agriculture Information System",
    description:
      "A municipality-aware agriculture operations platform that brings farmer records, GIS parcel mapping, assistance releases, animal-health services, cooperatives, machinery monitoring, reports, and audit trails into one secure Laravel system.",
    image: "/images/projects/agrigov-cover.jpg",
    images: [
      {
        id: 900101,
        project_id: 9001,
        image: "/images/projects/agrigov-landing.png",
        caption: "AgriGOV public landing page and farmer services",
      },
      {
        id: 900102,
        project_id: 9001,
        image: "/images/projects/agrigov-dashboard.png",
        caption: "Operations dashboard and agriculture assistance overview",
      },
      {
        id: 900103,
        project_id: 9001,
        image: "/images/projects/agrigov-parcel-map.png",
        caption: "GIS parcel map and municipality boundaries",
      },
    ],
    category: "Software Development",
    technologies:
      "Laravel, PHP, MySQL, Blade, Tailwind CSS, JavaScript, Google Maps, GIS",
    github_url: "https://github.com/vrash12/agri",
    featured: 1,
    published: 1,
  },
  {
    id: 9002,
    title: "Servalyn",
    description:
      "An editorial landing page for a digital studio offering websites, custom software, mobile apps, automation, AI solutions, and integrations, with interactive previews and an accessible project inquiry flow.",
    image: "/images/projects/servalyn-cover.png",
    category: "Web Development",
    technologies:
      "React, TypeScript, Vite, SSR pre-rendering, SEO, accessibility, CSS",
    featured: 1,
    published: 1,
  },
];

function isCoPacific(project: Pick<Project, "id" | "title">) {
  const title = project.title.toLowerCase().replace(/[^a-z0-9]/g, "");

  return project.id === 12 || project.id === 9004 ||
    title === "copacificwebsite" || title === "copacificdistributors";
}

export function mergeCuratedProjects(projects: Project[]) {
  const coPacific = curatedProjects.find((project) => project.id === 12)!;
  let coPacificIncluded = false;
  const refreshedProjects = projects.flatMap((project) => {
    if (!isCoPacific(project)) return [project];
    if (coPacificIncluded) return [];

    coPacificIncluded = true;
    return [{ ...coPacific, created_at: project.created_at, updated_at: project.updated_at }];
  });
  const existingTitles = new Set(
    refreshedProjects.map((project) => project.title.trim().toLowerCase())
  );

  return [
    ...refreshedProjects,
    ...curatedProjects.filter(
      (project) => !existingTitles.has(project.title.trim().toLowerCase())
    ),
  ];
}

export function getCuratedProject(id?: string | number | null) {
  // Preserve the URL shared when Co Pacific was first added as a curated entry.
  const numericId = Number(id) === 9004 ? 12 : Number(id);

  return curatedProjects.find((project) => project.id === numericId);
}
