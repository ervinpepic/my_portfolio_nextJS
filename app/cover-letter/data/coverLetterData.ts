export interface ReferenceItem {
  name: string;
  title: string;
  organization: string;
  phone?: string;
  email: string;
  location: string;
}

export const coverLetterData = {
  date: "December 2026",
  salutation: "Dear Hiring Manager,",
  paragraphs: [
    "I am writing to express my strong interest in the Software Engineer position at your organization. With over 8 years of hands-on experience designing, building, and deploying full-stack web, mobile, and desktop applications—backed by an MSc in Software Encryption—I bring both deep technical versatility and reliable end-to-end project ownership.",
    "Since 2016, I have delivered production systems across diverse sectors, including an interactive global language-learning platform at GlobeAbc (Laravel, Angular, PostgreSQL, Stripe/PayPal), high-traffic civic portals for Rožaje Municipality, enterprise insurance software at Bild-Studio (PHP, Drupal/Symfony), and student information automation systems at the International University of Novi Pazar. I take ownership of the full software development lifecycle—from architecture and database design to API integration, testing, and deployment.",
    "My core technical stack spans Python (Django, Flask), PHP (Laravel, Drupal, Symfony), and TypeScript/JavaScript (Angular, React, Next.js), alongside system-level languages (C, C++, Go, Java) and cross-platform administration across Linux, macOS, and Windows. Whether collaborating with distributed remote teams in the US or working on-site in Europe, I focus on writing clean, maintainable code and delivering user-friendly solutions on schedule.",
    "Please find my enclosed CV and references for your review. I would welcome the opportunity to discuss how my background and engineering approach can contribute to your team's upcoming projects.",
  ],
  signOff: "Sincerely,",
  signature: "Ervin Pepic",
};

export const referencesData: ReferenceItem[] = [
  {
    name: "Seid Babić",
    title: "CEO",
    organization: "GlobeAbc",
    phone: "+382 69 531 703",
    email: "seid@globeabc.com",
    location: "Suhopoljska III, Rožaje, Montenegro",
  },
  {
    name: "Arben Jakupi",
    title: "CEO",
    organization: "Woodmania",
    phone: "+382 63 223 383",
    email: "woodmania@europe.com",
    location: "Bandžovo brdo, Rožaje, Montenegro",
  },
  {
    name: "Enver Biševac",
    title: "Software Engineer",
    organization: "Symphony",
    phone: "+381 64 8891 552",
    email: "e.bisevac@uninp.edu.rs",
    location: "Avnoja, Novi Pazar, Serbia",
  },
  {
    name: "Mirza Delić",
    title: "CTO",
    organization: "Uptree Ltd.",
    phone: "+381 64 5436 379",
    email: "me@mirzadelic.com",
    location: "Beogradska, Novi Pazar, Serbia",
  },
  {
    name: "Prof. Dr. Muzafer Saračević",
    title: "Dean of IT Department",
    organization: "International University of Novi Pazar (IUNP)",
    phone: "+381 60 4979 797",
    email: "muzfers@gmail.com",
    location: "Ćerimidžinica, Novi Pazar, Serbia",
  },
  {
    name: "Prof. Dr. Saša Arsovski",
    title: "Programme Director AI",
    organization: "Raffles University",
    email: "sasa.arsovski@gmail.com",
    location: "Novi Sad, Serbia",
  },
  {
    name: "Bild-Studio",
    title: "Boutique Product Development Partner",
    organization: "Bild-Studio Podgorica",
    phone: "+382 67 000 275",
    email: "info@bild-studio.com",
    location: "Romanovih 33, Podgorica, Montenegro",
  },
  {
    name: "Mufti Abdurrahman Kujević",
    title: "Leadership",
    organization: "Mešihat Muftijstva Sandžačkog",
    phone: "+381 64 8891 944",
    email: "abdurrahman_k@live.com",
    location: "Gradska 1, Novi Pazar, Serbia",
  },
];
