import type { Project } from "../types";

export const PROJECT_OWNERSHIP_LABEL = "Sole Developer";
export const PROJECT_OWNERSHIP_STATEMENT =
  "Independently designed and developed the complete software implementation.";

export type ProjectCaseStudy = {
  matchTitle: string;
  projectId: number;
  fallbackImage: string;
  fallbackGithubUrl?: string;
  fallbackLiveUrl?: string;
  liveLinkLabel?: string;
  label: string;
  title: string;
  summary: string;
  problem: string;
  contribution: string;
  architecture: string;
  technologies: string[];
  capabilities: Array<{
    title: string;
    description: string;
  }>;
  delivery: string[];
  result: string;
  resultLabel: string;
  proofLabel: string;
};

export const flagshipCaseStudies: ProjectCaseStudy[] = [
  {
    "matchTitle": "LAZULA",
    "projectId": 9005,
    "fallbackImage": "/images/projects/lazula-today.jpg",
    "label": "Multi-tenant real estate CRM & AI",
    "title": "LAZULA Real Estate Platform",
    "summary": "A live CRM and website platform for real estate teams. It brings leads, contacts, texts, emails, follow-ups, MLS listings, and transactions into one system, with a separate website for each team.",
    "problem": "The first client, an Indiana real estate team, worked across separate tools for its website, CRM, calls, and transactions. Contacts were repeated, follow-ups were easy to miss, and the team did not control its own system.",
    "contribution": "I am the lead developer. I designed and built the Laravel and Vue application, the MLS data import, the lead and messaging workflows, the AI service, and the server deployment, working from the client's written tickets and feedback.",
    "architecture": "Laravel 13 and MySQL/MariaDB serve a Vue 3 and TypeScript staff app through Inertia, while Blade renders the public team websites. Every record is scoped to its team. Redis runs the cache and queues, and scheduled jobs sync MLS listings through one shared rate limiter. A separate Laravel service, LAZULA.ai, owns all Claude and OpenAI calls and returns structured drafts that a person approves.",
    "technologies": [
      "Laravel 13",
      "PHP 8.4",
      "Vue 3",
      "Inertia",
      "TypeScript",
      "Tailwind CSS",
      "MySQL / MariaDB",
      "Redis",
      "Telnyx",
      "Postmark",
      "MLS Grid",
      "Claude API",
      "OpenAI API",
      "MCP"
    ],
    "capabilities": [
      {
        "title": "Lead intake and routing",
        "description": "Collects leads from web forms, email, calls, and texts, matches them to existing contacts by phone or email, and shares them among agents by each team's rules."
      },
      {
        "title": "One contact timeline",
        "description": "Keeps calls, texts, emails, notes, tasks, and saved home searches on one page, so an agent sees the whole history before calling."
      },
      {
        "title": "Consent-aware messaging",
        "description": "Checks email and text opt-outs before every message. Follow-up plans pause when a person replies."
      },
      {
        "title": "AI with human approval",
        "description": "Drafts replies, suggests lead sorting, and reads contract dates for staff to check. An MCP server lets Claude and ChatGPT read the CRM with each user's own access."
      }
    ],
    "delivery": [
      "Team isolation, role-based access, optional two-factor sign-in, and audit records",
      "More than 6,800 automated tests in the code base",
      "One shared limiter keeps every MLS request within the provider's limits",
      "A query change cut one page over a 145,000-row table from 4–5 seconds to 0.3 seconds",
      "Releases to a Linux VPS with a database backup first and a quick rollback"
    ],
    "result": "Live CRM · 6,800+ automated tests",
    "resultLabel": "In use by a US real estate team, with more teams supported by design",
    "proofLabel": "Explore the platform"
  },
  {
    "matchTitle": "MoveMuncie",
    "projectId": 9006,
    "fallbackImage": "/images/projects/movemuncie-home.jpg",
    "fallbackLiveUrl": "https://movemuncie.com/",
    "liveLinkLabel": "Visit movemuncie.com",
    "label": "MLS home search website",
    "title": "MoveMuncie Real Estate Website",
    "summary": "The live home search website of The ORR Home Selling Team in Muncie, Indiana. Buyers search MLS listings in plain words or on a map, estimate a monthly payment, and reach the team in one place.",
    "problem": "The team needed a website it controls, with current MLS listings, useful search tools, and inquiries that go straight into its CRM instead of a separate inbox.",
    "contribution": "I designed and built the public site on the LAZULA platform: home search and map, listing pages, payment and comparison tools, area guides, search engine basics, and the forms that create leads in the CRM.",
    "architecture": "Laravel and Blade render the pages on the server, with TypeScript for the map, filters, and calculators. Listings from two Indiana MLS sources arrive through MLS Grid and are stored in MySQL/MariaDB. Photos are served in several sizes from Cloudflare R2, and Redis caches heavy results.",
    "technologies": [
      "Laravel",
      "PHP",
      "Blade",
      "TypeScript",
      "Tailwind CSS",
      "Leaflet",
      "MySQL / MariaDB",
      "Redis",
      "MLS Grid API",
      "Cloudflare R2"
    ],
    "capabilities": [
      {
        "title": "Plain-language home search",
        "description": "Turns a request like “3 bed ranch under $300K” into filters the visitor can see and change."
      },
      {
        "title": "Map and school search",
        "description": "Shows homes on a map with price pins and lets buyers search by area or school."
      },
      {
        "title": "Matching payment estimates",
        "description": "Search results and each home's calculator use the same tax, insurance, and HOA rules, so the monthly payment agrees on both pages."
      },
      {
        "title": "Leads connected to the CRM",
        "description": "Contact forms, saved homes, and saved searches create or update the same contact in LAZULA."
      }
    ],
    "delivery": [
      "Two MLS sources, with the listing office and data source shown on listings",
      "Permanent page addresses for homes, with XML sitemaps and structured data",
      "Layouts checked from small phones to desktop screens",
      "The team's older domain, orrhomes.com, now redirects to the site"
    ],
    "result": "Live at movemuncie.com · 2 MLS sources",
    "resultLabel": "Home search and lead capture connected to the team's own CRM",
    "proofLabel": "Explore the build & live website"
  },
  {
    matchTitle: "FitQuest",
    projectId: 9003,
    fallbackImage: "/images/projects/fitquest-home.png",
    label: "Camera-guided fitness and gamification",
    title: "FitQuest",
    summary:
      "A mobile fitness app that turns home bodyweight workouts into a game, with real-time camera-based rep counting, form checks, spoken coaching, and progress shared through friends and challenges.",
    problem:
      "Home workouts need clear movement feedback and a reason to keep returning. FitQuest combines camera-guided exercise tracking with points, streaks, achievements, and social challenges to support consistent practice.",
    contribution:
      "I built the React Native and Expo mobile experience, connected Google ML Kit Pose Detection through a custom Kotlin Expo native module, and implemented a Flask REST API for login, profiles, workout records, and social data.",
    architecture:
      "React Native 0.81 and Expo SDK 54 provide the TypeScript mobile client. Expo Router organizes tabs, onboarding, authentication, and workout screens. Zustand and React Context manage state, AsyncStorage persists the login token, and Axios calls the Flask REST API on port 5001. react-native-vision-camera supplies the live camera feed to Google ML Kit Pose Detection through the custom Kotlin module at modules/mlkit-pose. Expo Speech delivers coaching cues, with Expo Audio and Haptics for feedback. Flask-SQLAlchemy and SQLAlchemy 2 store profiles, workouts, and social data in SQLite by default, with MySQL through PyMySQL as an option. Flask-JWT-Extended handles login tokens; Flask-CORS and python-dotenv support configuration.",
    technologies: [
      "React Native 0.81", "Expo SDK 54", "TypeScript", "Expo Router",
      "Zustand", "React Context", "AsyncStorage", "Axios",
      "react-native-vision-camera", "Google ML Kit Pose Detection", "Kotlin",
      "Expo Speech", "Expo Audio", "Expo Haptics", "react-native-svg",
      "Expo Linear Gradient", "@expo/vector-icons", "Python", "Flask",
      "Flask-SQLAlchemy", "SQLAlchemy 2", "Flask-JWT-Extended", "Flask-CORS",
      "python-dotenv", "SQLite", "MySQL", "PyMySQL", "Gunicorn", "Docker",
      "Android Studio", "Gradle", "ESLint", "Git",
    ],
    capabilities: [
      { title: "Real-time movement feedback", description: "Uses the phone camera and pose detection to count reps and check form for 13 bodyweight exercises, including push-ups, squats, plank, lunges, and burpees." },
      { title: "Spoken coaching", description: "Provides spoken coaching cues with audio and haptic feedback during workouts." },
      { title: "Workout progression", description: "Turns workouts into points, levels, streaks, and achievements, with daily and weekly activity summaries." },
      { title: "Social motivation", description: "Lets users add friends, follow their activity, and take on challenges together." },
    ],
    delivery: [
      "Android development builds use Android Studio and Gradle for the custom Kotlin pose-detection module",
      "Flask REST API deployment is supported by Gunicorn and a Dockerfile",
      "SQLite is the default database, with optional MySQL support through PyMySQL",
      "ESLint and Git support the development workflow",
    ],
    result: "13 exercises · real-time pose feedback",
    resultLabel: "Camera-guided home workouts with game-like progression and social challenges",
    proofLabel: "Explore the mobile app screenshots",
  },
  {
    matchTitle: "Co Pacific",
    projectId: 12,
    fallbackImage: "/images/projects/copacific-home.jpg",
    fallbackLiveUrl: "https://copacific.org/",
    liveLinkLabel: "Visit copacific.org",
    label: "WordPress catalog, migration & technical SEO",
    title: "Co Pacific Distributors",
    summary:
      "A live commercial kitchen equipment and parts website for a Guam distributor, with six editable pages, 32 brands, 211 products, instant catalog search, and guided quote, service, and parts requests.",
    problem:
      "The original static website needed an editable brand and product catalog, clearer equipment discovery, and a dependable move to WordPress that preserved existing links and search visibility.",
    contribution:
      "I rebuilt the six-page site around Elementor, created a custom Hello Elementor child theme and CoPacific Core plugin, implemented the catalog and request workflows, added technical SEO, and migrated the complete site to Hostinger over SSH.",
    architecture:
      "WordPress and MySQL store the content. Elementor manages page layouts, the child theme provides the shared design system and navigation, and a PHP plugin registers products, brand taxonomy, metadata, templates, shortcodes, and a cached REST search endpoint. Vanilla JavaScript handles filters, galleries, recently viewed products, and a request list stored in the visitor's browser.",
    technologies: [
      "WordPress",
      "PHP",
      "MySQL",
      "Elementor",
      "JavaScript / HTML / CSS",
      "Yoast SEO",
      "Contact Form 7",
      "Flamingo",
      "WP-CLI",
      "Hostinger",
      "SSH / SFTP",
      "Puppeteer",
    ],
    capabilities: [
      {
        title: "Editable equipment catalog",
        description:
          "Custom product records and brand taxonomy organize 211 products across 32 brands, with model and SKU metadata, specifications, galleries, related items, and category filters.",
      },
      {
        title: "Search-to-request journey",
        description:
          "Instant model and brand suggestions, recently viewed products, and a saved request list carry selected equipment into a prefilled parts form. Four forms support quick inquiries, equipment quotes, service, and parts requests.",
      },
      {
        title: "Technical SEO implementation",
        description:
          "Yoast integration adds unique titles and descriptions, canonical URLs, social metadata, XML sitemaps, breadcrumbs, internal links, and LocalBusiness, Product, and collection structured data. Legacy .html URLs redirect to their WordPress equivalents.",
      },
      {
        title: "Responsive production delivery",
        description:
          "Accessible mobile navigation, keyboard-friendly galleries and forms, WebP image sizes, and deferred scripts support the public experience. Hostinger deployment includes backups, database migration, serialized URL replacement, and regenerated Elementor styles.",
      },
    ],
    delivery: [
      "Custom child theme and PHP plugin keep presentation, catalog logic, and editable content separate",
      "WP-CLI importer updates media, catalog records, forms, pages, menus, and SEO data without duplicating imported objects",
      "SSH/SFTP deployment with a verified upload checksum, old-site backup, production database settings, fresh security keys, and tested administrator access",
      "Rebuilt 274 image sets and confirmed that no attachment files or localhost URLs remained in Elementor content",
      "Browser checks covered all six pages, representative catalog routes, request-list prefilling, form tabs, mobile navigation, broken images, and layout overflow",
      "Audited all 249 sitemap URLs plus search and 404 pages: zero errors or warnings, no duplicate titles or descriptions, and valid structured data",
    ],
    result: "32 brands · 211 products · 0 SEO issues",
    resultLabel:
      "Six pages deployed at copacific.org; all 249 sitemap pages passed the launch SEO audit",
    proofLabel: "Explore the build & live website",
  },
  {
    matchTitle: "PGT Onboard",
    projectId: 11,
    fallbackImage: "1787360189802-fe4728fdd3e814b7f47ba680.png",
    label: "Award-winning mobility platform",
    title: "PGT Onboard",
    summary:
      "A connected public-transport platform that combines live vehicle tracking, passenger visibility, electronic ticketing, and daily fleet operations in one system.",
    problem:
      "Commuters lacked reliable arrival and occupancy information, while transport staff handled ticketing, top-ups, schedules, and vehicle monitoring through disconnected processes.",
    contribution:
      "I built the connected commuter and operations workflows, integrating live GPS and passenger data, ETA and schedule views, QR wallet ticketing, top-ups, announcements, and role-specific dashboards.",
    architecture:
      "React Native clients communicate with Flask and MySQL through 120+ REST API routes across four role-based workflows. MQTT carries live GPS and passenger-count data from IoT hardware, with real-time ETA, QR e-ticketing, and a closed-loop wallet.",
    technologies: [
      "React Native",
      "Flask",
      "Python",
      "MySQL",
      "MQTT",
      "Arduino",
      "Google Maps API",
    ],
    capabilities: [
      {
        title: "Live fleet visibility",
        description:
          "Shows vehicle locations, estimated arrival times, schedules, and passenger occupancy for better trip decisions.",
      },
      {
        title: "Digital fare journey",
        description:
          "Supports QR wallet payments, passenger top-ups, and staff ticket issuance in a connected flow.",
      },
      {
        title: "Operations control",
        description:
          "Gives transport teams tools for buses, schedules, announcements, ticketing activity, and sales monitoring.",
      },
      {
        title: "Connected hardware",
        description:
          "Streams GPS and passenger-count data from Arduino-based vehicle hardware through MQTT services.",
      },
    ],
    delivery: [
      "Role-separated commuter, teller, officer, and manager journeys",
      "Piloted across 3 minibuses with 23 seats each and validated by 69 stakeholders plus 3 IT professionals",
      "Recorded 0.71-minute average ETA variance, correct APC counts at 8 of 10 stops, and a 4.70/5 commuter usability score",
      "Four recorded end-to-end demonstrations validate the core role flows",
      "Cloud-deployed backend connected to mobile clients and IoT hardware",
    ],
    result: "Best Capstone Project + 3rd Place",
    resultLabel:
      "Recognized at the 2026 university-wide STEM research competition",
    proofLabel: "View case study & 4 demos",
  },
  {
    matchTitle: "Barangay SOMS",
    projectId: 16,
    fallbackImage: "1787351715257-07e92bfed2c5386f9b4b4fd7.png",
    fallbackGithubUrl: "https://github.com/vrash12/barangay-repo",
    label: "Public-service operations platform",
    title: "Barangay SOMS",
    summary:
      "A secure Laravel service-operations system that brings resident records and front-line barangay services into one accountable, searchable workflow.",
    problem:
      "Resident, household, certificate, complaint, appointment, payment, and reporting records can become fragmented across paper files and separate spreadsheets, slowing service and weakening traceability.",
    contribution:
      "I designed and implemented the end-to-end system: resident-facing requests, staff processing, administrator controls, analytics, decision-support recommendations, notifications, reports, and exports.",
    architecture:
      "A Laravel 12 and MySQL application uses Blade, Tailwind CSS, Alpine.js, and Chart.js for responsive role-specific workflows, with scheduled jobs for notifications and dedicated reporting services.",
    technologies: [
      "Laravel 12",
      "PHP 8.2",
      "MySQL",
      "Tailwind CSS",
      "Alpine.js",
      "Chart.js",
    ],
    capabilities: [
      {
        title: "Resident records",
        description:
          "Organizes resident and household profiles while turning demographic data into useful administrative insights.",
      },
      {
        title: "Digital service requests",
        description:
          "Coordinates certificate requests, appointments, complaints, and their staff processing stages.",
      },
      {
        title: "Accountable operations",
        description:
          "Tracks transactions, notifications, reminders, permissions, and audit activity across user roles.",
      },
      {
        title: "Decision-ready reporting",
        description:
          "Provides recommendations, analytics, and PDF, CSV, and Excel exports for planning and reporting.",
      },
    ],
    delivery: [
      "Granular role and permission checks, inactivity timeout, and audit logging",
      "62 automated test methods across 20 test files cover access and service workflows",
      "Validated requests plus PDF, CSV, and Excel reporting and export paths",
    ],
    result: "8 service areas · 3 user groups",
    resultLabel:
      "One system for records, requests, appointments, complaints, finance, reports, and communications",
    proofLabel: "Explore implementation",
  },
  {
    matchTitle: "AmoraCare",
    projectId: 14,
    fallbackImage: "1784701416782-345718058-amor1.png",
    label: "Enterprise-style case management",
    title: "AmoraCare",
    summary:
      "A role-based adoption and donation platform that combines sensitive case operations with explainable, human-reviewed AI assistance.",
    problem:
      "Adoption work involves sensitive profiles, extensive document requirements, multi-stage reviews, matching decisions, donations, and legal guidance that are difficult to coordinate safely in disconnected tools.",
    contribution:
      "I developed the full-stack case, document, donation, reporting, and matching workflows, then integrated AI-assisted legal guidance and matching explanations without replacing human review.",
    architecture:
      "Laravel and MySQL manage operational data and role workflows. A separate Django REST service handles retrieval-assisted legal guidance and matching support through a containerized API deployed on Google Cloud Run.",
    technologies: [
      "Laravel",
      "MySQL",
      "Django REST",
      "Python",
      "OpenAI API",
      "Docker",
      "Google Cloud Run",
    ],
    capabilities: [
      {
        title: "Adoption case lifecycle",
        description:
          "Coordinates applications, child and parent profiles, review stages, notes, and case progress in one place.",
      },
      {
        title: "Controlled documents",
        description:
          "Manages requirements, verification, reviewer permissions, and protected document access for sensitive cases.",
      },
      {
        title: "Human-reviewed matching",
        description:
          "Combines deterministic matching scores with AI-supported explanations while keeping decisions with reviewers.",
      },
      {
        title: "Guidance and reporting",
        description:
          "Adds retrieval-assisted legal guidance, donation workflows, operational reports, and decision-support views.",
      },
    ],
    delivery: [
      "Protected admin, prospective-parent, and external-reviewer journeys",
      "Case-level reviewer authorization and controlled private-document access",
      "AI failures preserve deterministic scores and route decisions back to human review",
    ],
    result: "2 connected services · 3 protected journeys",
    resultLabel:
      "Operational case management and AI assistance remain separated, maintainable, and independently deployable",
    proofLabel: "Review system architecture",
  },
  {
    matchTitle: "AgriGOV Agriculture Information System",
    projectId: 9001,
    fallbackImage: "/images/projects/agrigov-cover.jpg",
    label: "Municipality-aware agriculture platform",
    title: "AgriGOV Agriculture Information System",
    summary:
      "An agriculture information and GIS management system supporting 150+ farmer and land records, with municipality-scoped operations, farmer self-service, parcel maps, assistance history, and Sentinel-2 vegetation analysis.",
    problem:
      "Agriculture offices need a dependable way to coordinate farmer records, mapped parcels, assistance releases, animal-health services, equipment, and reports while keeping each municipality's operational data separated.",
    contribution:
      "I built and deployed AgriGOV during my February–May 2026 internship. Continued development from June 2026 to the present adds a farmer self-service portal for personal records, mapped parcels, seasonal crops, and assistance history, alongside protected office workflows.",
    architecture:
      "Laravel and MySQL provide the application and data layer. Blade, Tailwind CSS, and JavaScript support responsive office workflows, while Google Maps and GIS geometry power parcel mapping, municipality boundaries, and public QR land verification.",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Blade",
      "Tailwind CSS",
      "JavaScript",
      "Google Maps",
      "GIS",
    ],
    capabilities: [
      {
        title: "Farmer registry and identity",
        description:
          "Maintains farmer profiles, source-row history, classifications, assistance history, digital IDs, and privacy-limited public QR verification.",
      },
      {
        title: "GIS parcel workspace",
        description:
          "Maps farm parcels with KML/KMZ imports and municipality boundaries. Copernicus Sentinel-2 imagery and NDVI analysis show vegetation maps, observation dates, and greenness statistics with plain-language explanations and cloud-data limitations.",
      },
      {
        title: "Agriculture and animal services",
        description:
          "Tracks agriculture and fisheries assistance, distribution sheets, animal-health services, cooperatives, and machinery inventory.",
      },
      {
        title: "Decision-ready operations",
        description:
          "Provides scoped dashboards, charts, exports, weather links, protected backups, account controls, and audit trails for office decisions.",
      },
    ],
    delivery: [
      "70+ protected workflows enforce municipality-level data separation and province-scoped oversight with audit trails",
      "Farmer self-service and public QR verification pages exclude sensitive internal records",
      "Validation, throttling, CSRF protection, audit redaction, and concurrency safeguards for operational workflows",
      "Responsive states, report tables, spreadsheet-safe exports, and documented deployment and backup procedures",
    ],
    result: "6 operational areas · 7 supported roles",
    resultLabel:
      "A single system coordinates farmer services and agriculture-office oversight without losing municipality boundaries",
    proofLabel: "Explore system architecture",
  },
  {
    matchTitle: "Servalyn",
    projectId: 9002,
    fallbackImage: "/images/projects/servalyn-cover.png",
    label: "Editorial digital-studio website",
    title: "Servalyn",
    summary:
      "A bold, responsive studio website that turns a service catalog into an interactive story with animated previews, structured content, and a guided project inquiry flow.",
    problem:
      "A digital studio needs to explain a broad range of capabilities without feeling like a generic agency page, while still giving visitors a clear path from curiosity to a useful project brief.",
    contribution:
      "I designed and built the complete experience, from the editorial visual system and responsive layout to the interactive service index, buildable selections, contact form, SEO metadata, structured data, and pre-rendered HTML.",
    architecture:
      "React and TypeScript drive the interactive page, Vite builds the production bundle and server-rendered HTML, and component-level CSS handles the visual system, motion, responsive layouts, and reduced-motion behavior without a UI library.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "SSR pre-rendering",
      "SEO",
      "Accessible HTML",
      "Responsive CSS",
    ],
    capabilities: [
      {
        title: "Interactive service story",
        description:
          "A six-service index expands in place and keeps the hero preview synchronized with the visitor's current area of interest.",
      },
      {
        title: "Guided project selection",
        description:
          "Visitors can pick the type of work they need and carry those selections into the contact form as a clearer starting brief.",
      },
      {
        title: "Performance and discoverability",
        description:
          "Pre-rendered HTML, generated metadata, structured data, lazy-loaded toolbox assets, and a sitemap support search and fast first render.",
      },
      {
        title: "Accessible interaction",
        description:
          "Skip links, focus states, labelled errors, keyboard navigation, native disclosures, and reduced-motion support keep the experience usable.",
      },
    ],
    delivery: [
      "Responsive desktop and mobile layouts with a focus-trapped navigation menu",
      "Contact validation with email-draft fallback and optional endpoint mode",
      "Reduced-motion behavior, SEO files, Open Graph assets, and production build documentation",
    ],
    result: "6 services · 72 toolbox technologies",
    resultLabel:
      "A distinctive studio presence that explains what can be built and helps visitors begin the right conversation",
    proofLabel: "Review the live experience",
  },
];

export function getProjectCaseStudy(
  project: Pick<Project, "id" | "title">
): ProjectCaseStudy | undefined {
  const normalizedTitle = project.title.toLowerCase();

  return flagshipCaseStudies.find(
    (caseStudy) =>
      project.id === caseStudy.projectId ||
      normalizedTitle.includes(caseStudy.matchTitle.toLowerCase())
  );
}

export function findProjectForCaseStudy(
  projects: Project[],
  caseStudy: ProjectCaseStudy
) {
  return projects.find(
    (project) =>
      project.id === caseStudy.projectId ||
      project.title
        .toLowerCase()
        .includes(caseStudy.matchTitle.toLowerCase())
  );
}

export function getPreferredProjectDescription(
  project: Pick<Project, "id" | "title" | "description">
) {
  return getProjectCaseStudy(project)?.summary || project.description;
}
