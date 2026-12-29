export interface ExperienceItem {
  role: string;
  company: string;
  projectUrl?: string;
  projectLabel?: string;
  location: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const cvData = {
  location: "Rožaje, Montenegro",
  phone: "+382 67 379 824",
  email: "dev.ervinpepic@gmail.com",
  website: "ervinpepic.com",
  github: "github.com/ervinpepic",
  linkedin: "linkedin.com/in/ervinpepic",

  about:
    "Full-Stack Software Engineer with 8+ years of experience architecting scalable web applications, custom CMS/LMS platforms, and cross-platform software. Skilled in Python, PHP/Laravel, and TypeScript, with an MSc in Software Encryption and hands-on system administration across Linux, macOS, and Windows. Proven track record delivering reliable production systems for international remote teams, educational institutions, and public-sector portals with a focus on clean architecture and problem-solving.",

  experience: [
    // Active / Ongoing Roles (Most Recent Start Date First)
        // Active / Ongoing Roles (Most Recent Start Date First)
        {
      role: "Full-Stack Web Developer & E-Commerce Engineer",
      company: "Bro Clothing",
      projectUrl: "https://broclothing.me",
      projectLabel: "broclothing.me",
      location: "Rožaje, Montenegro",
      period: "Nov 2026 – Present",
      highlights: [
        "Architected, launched, and actively maintain a men's fashion e-commerce platform combining WordPress/WooCommerce with custom Laravel backend services.",
        "Engineered multi-attribute product variation matrices (color/size swatches), AJAX cart/wishlist workflows, and custom business logic using PHP and Laravel.",
      ],
      stack: [
        "PHP",
        "Laravel",
        "WordPress",
        "WooCommerce",
        "MySQL",
        "JavaScript",
      ],
    },

    {
      role: "Full-Stack Software Engineer",
      company: "GlobeAbc",
      projectUrl: "https://globeabc.com",
      projectLabel: "globeabc.com",
      location: "Rožaje, Montenegro",
      period: "Oct 2020 – Present",
      highlights: [
        "Develop and maintain an interactive online language-learning platform powered by a Laravel backend and Angular/JavaScript frontend.",
        "Integrate and manage PostgreSQL and Firebase data layers alongside multi-gateway payment processing (Stripe, PayPal, WPS) and custom CMS/LMS course tools.",
      ],
      stack: [
        "Laravel",
        "Angular",
        "JavaScript",
        "PostgreSQL",
        "Firebase",
        "Stripe",
      ],
    },
    {
      role: "Full-Stack Software Engineer",
      company: "Muftijstvo Sandžačko",
      projectUrl: "https://vakufmape.org",
      projectLabel: "vakufmape.org",
      location: "Novi Pazar – Rožaje",
      period: "Nov 2019 – Present",
      highlights: [
        "Built and launched the initial digital waqf/property mapping portal using Angular and Bootstrap, structuring static boundary data across 14 Sandžak municipalities.",
        "Re-engineered the platform into Vakuf Mape v3.0, migrating to Angular 22 (Signals), Tailwind CSS, and Google Maps JavaScript API with custom mobile UX and cascading search filters.",
        "Decoupled geospatial polygon data into Firebase Firestore with client-side caching and automated production releases via GitHub Actions CI/CD to cPanel.",
      ],
      stack: [
        "TypeScript",
        "Angular",
        "Tailwind CSS",
        "Google Maps API",
        "Firebase",
        "GitHub Actions",
      ],
    },

    {
      role: "Full-Stack Web Developer",
      company: "Rožaje Municipality",
      projectUrl: "https://rozaje.me",
      projectLabel: "rozaje.me",
      location: "Rožaje, Montenegro",
      period: "Feb 2018 – Present",
      highlights: [
        "Evolved the official municipal portal into a full-CRUD civic platform serving local news, public announcements, and community events.",
        "Architected a hybrid stack combining WordPress CMS for editorial workflows with custom PHP/Laravel modules for extended public services.",
      ],
      stack: ["PHP", "Laravel", "WordPress", "MySQL", "JavaScript"],
    },

    // Past / Completed Roles (Reverse Chronological Order)
    {
      role: "Backend / Full-Stack Web Developer",
      company: "Bild-Studio",
      projectUrl: "https://bild-studio.net",
      projectLabel: "bild-studio.net",
      location: "Podgorica, Montenegro",
      period: "Jun 2021 – Jan 2022",
      highlights: [
        "Engineered backend architecture for the UNIQA insurance web platform and client applications using PHP, Drupal/Symfony, and the Bsurance API.",
        "Built responsive frontend views with Twig templating while collaborating in Agile sprints via JIRA and Slack.",
      ],
      stack: ["PHP", "Drupal", "Symfony", "Twig", "Bsurance API", "MySQL"],
    },
    {
      role: "Full-Stack Web Developer",
      company: "GetLeadsFast LLC",
      projectUrl: "https://cbdamericanshaman.com",
      projectLabel: "cbdamericanshaman.com",
      location: "California, USA (Remote)",
      period: "Dec 2017 – Dec 2018",
      highlights: [
        "Built and maintained a custom customer polling application for a US e-commerce platform using PHP and Laravel 4.2.",
        "Collaborated remotely with distributed engineering teams using Bitbucket version control and Slack.",
      ],
      stack: ["PHP", "Laravel", "JavaScript", "MySQL"],
    },
    {
      role: "Full-Stack Web Developer",
      company: "International University of Novi Pazar",
      projectUrl: "https://uninp.edu.rs",
      projectLabel: "uninp.edu.rs",
      location: "Novi Pazar, Serbia",
      period: "Jul 2016 – Nov 2018",
      highlights: [
        "Developed and maintained internal university web applications and administrative automation tools using Python (Django/DRF), Java, and Angular.",
        "Managed cross-platform system administration across Linux, Windows, and macOS environments.",
      ],
      stack: [
        "Python",
        "Django",
        "Django REST",
        "Java",
        "TypeScript",
        "Angular",
        "Linux",
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: "MSc in Software Encryption",
      institution: "International University of Novi Pazar",
      period: "2016 – 2017",
    },
    {
      degree: "Engineer's Degree in Computer Science",
      institution: "International University of Novi Pazar",
      period: "2012 – 2016",
    },
  ] as EducationItem[],

  languages: [
    { name: "Montenegrin / Serbian / Bosnian", level: "Native" },
    { name: "English", level: "C2 (Proficient)" },
    { name: "Arabic", level: "B2 (Upper Intermediate)" },
  ] as LanguageItem[],

  coreCompetencies: [
    "Linux, macOS & Windows SysAdmin",
    "CMS & LMS Architecture",
    "REST API & Payment Integrations",
    "Problem Solving & Critical Thinking",
    "Teamwork & Remote Collaboration",
    "Self-Motivated & Accountable",
  ],
};
