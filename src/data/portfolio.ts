// Single source of truth for all portfolio content.
// Edit text, links and projects here — components only render this data.

// Showcase thumbnails (sources: src/assets/Images/thumbnails/*.png)
import hirelane from "@/assets/Images/web/hirelane.webp";
import hirelaneSmall from "@/assets/Images/web/hirelane-800.webp";
import lexita from "@/assets/Images/web/lexita-showcase.webp";
import lexitaSmall from "@/assets/Images/web/lexita-showcase-800.webp";
import barista from "@/assets/Images/web/barista-showcase.webp";
import baristaSmall from "@/assets/Images/web/barista-showcase-800.webp";
import bingChun from "@/assets/Images/web/bing-chun-showcase.webp";
import bingChunSmall from "@/assets/Images/web/bing-chun-showcase-800.webp";
import pdfSwami from "@/assets/Images/web/pdf-swami-showcase.webp";
import pdfSwamiSmall from "@/assets/Images/web/pdf-swami-showcase-800.webp";
import lifeLk from "@/assets/Images/web/lifelk.webp";
import lifeLkSmall from "@/assets/Images/web/lifelk-800.webp";
import cafe from "@/assets/Images/web/cafe.webp";
import cafeSmall from "@/assets/Images/web/cafe-800.webp";
import restaurant from "@/assets/Images/web/restaurant.webp";
import restaurantSmall from "@/assets/Images/web/restaurant-800.webp";
import hotzy from "@/assets/Images/web/hotzy.webp";
import hotzySmall from "@/assets/Images/web/hotzy-800.webp";
import damro from "@/assets/Images/web/damro.webp";
import damroSmall from "@/assets/Images/web/damro-800.webp";
import wisepath from "@/assets/Images/web/wisepath.webp";
import wisepathSmall from "@/assets/Images/web/wisepath-800.webp";
import wisepathMobile from "@/assets/Images/web/wisepath-mobile.webp";
import wisepathMobileSmall from "@/assets/Images/web/wisepath-mobile-800.webp";
import { projectLogos, type ProjectLogo } from "@/data/project-logos";
import portrait from "@/assets/Images/web/portrait.webp";

export const profile = {
  firstName: "Lakindu",
  lastName: "Perera",
  handle: "LAK3Y",
  role: "Freelance Web & Mobile App Developer",
  tagline: "A passionate Software Engineer with a keen eye for designing innovation.",
  location: "Sri Lanka",
  timeZone: "Asia/Colombo",
  portrait,
  email: "verdentperera@gmail.com",
  whatsappNumber: "94772648062",
  formEndpoint: "https://formspree.io/f/xeewqbrw",
  responseTime: "I typically respond to freelance inquiries within 24 hours.",
};

export const whatsappLink = `https://wa.me/${profile.whatsappNumber}`;
export const mailtoLink = `mailto:${profile.email}`;

export const socials = [
  { label: "GitHub", href: "https://github.com/LAKEY82" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lakindu-perera-2988b91b5/" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01aaf9522a8cf4374a?mp_source=share" },
  { label: "WhatsApp", href: whatsappLink },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  statement:
    "I design and build highly interactive, responsive web interfaces and iOS & Android applications.",
  paragraphs: [
    "As a freelance developer, I partner directly with founders and technical leaders to turn specifications into production-ready software.",
    "My stack is focused on modern JS/TS frameworks, using React and Next.js on the web, and React Native for unified cross-platform mobile apps. I prioritize high performance, minimal load times, and fluid micro-animations that keep users engaged.",
  ],
  stats: [
    { value: 5, suffix: "+", label: "Years coding" },
    { value: 25, suffix: "+", label: "Projects shipped" },
    { value: 100, suffix: "%", label: "Satisfaction" },
  ],
};

export const skillCategories = [
  {
    title: "Web Apps",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "GraphQL"],
  },
  {
    title: "Mobile Apps",
    skills: ["React Native", "Expo", "Android SDK", "App Store Deploy", "Push Notifications"],
  },
  {
    title: "Backend & DB",
    skills: ["Node.js", "Express", "Supabase", "PostgreSQL", "MongoDB", "REST APIs"],
  },
  {
    title: "Tools & Infra",
    skills: ["Git / GitHub", "Docker", "Figma", "Vercel / AWS", "Firebase", "Agile / Scrum"],
  },
];

/** Words used by the moving-typography marquee. */
export const marqueeTech = ["React", "Next.js", "React Native", "TypeScript", "Node.js", "Supabase", "Framer"];

/** Product types shown in the moving strip above "Selected work". */
export const solutions = [
  "E-commerce Platforms",
  "Mobile Applications",
  "SaaS Platforms",
  "LMS Systems",
  "Business Websites",
  "Landing Pages",
  "ERP Systems",
  "CRM Systems",
  "POS Systems",
  "AI-Powered Applications",
  "Admin Dashboards",
  "Booking Systems",
  "Business Automation Systems",
];

export type ProjectImage = {
  src: string;
  /** Responsive candidates so small screens download the 800px file. */
  srcSet: string;
  width: number;
  height: number;
  /** Describes what the screenshot actually shows, not just the project name. */
  alt: string;
};

/** Project screenshot at full size (1600w unless noted) plus its 800w variant. */
const shot = (src: string, small: string, alt: string, width = 1600, height = 900): ProjectImage => ({
  src,
  srcSet: `${small} 800w, ${src} ${width}w`,
  width,
  height,
  alt,
});

export type Project = {
  title: string;
  category: string;
  description: string;
  image: ProjectImage;
  /** Outline logo for the desktop card. Omit when the project has no logo. */
  logo?: ProjectLogo;
  tags: string[];
  /** Omit when the project has no public link. */
  link?: string;
  /** Text for the link and custom cursor. */
  linkLabel?: string;
  /** Path of the project's case-study page, if it has one. */
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    title: "HireLane",
    logo: projectLogos.hirelane,
    category: "AI Web Application",
    description:
      "An AI recruitment tool that turns a hiring inbox into a shortlist. It reads applications straight from Gmail or a company mailbox, uses AI to pull out each candidate's skills and experience, sorts every CV, and sends kind, personal rejection emails in one click.",
    image: shot(
      hirelane,
      hirelaneSmall,
      "HireLane on a laptop: the overview dashboard with applicant, to-review, shortlisted and rejected counts, beside the sign-in screen",
    ),
    tags: ["Next.js", "React", "Tailwind CSS", "AI"],
    link: "https://hirelanehr.netlify.app/login",
    linkLabel: "Open app",
    caseStudy: "/work/hirelane",
  },
  {
    title: "LexitaAI",
    logo: projectLogos.lexita,
    category: "AI Web Application",
    description:
      "An AI contract analysis platform that turns a long agreement into a clear report. It scores risks, finds clauses that contradict each other, tracks obligations and deadlines, and checks every quote against the original contract.",
    image: shot(
      lexita,
      lexitaSmall,
      "Lexita on a laptop: a contract report scoring overall risk as High, with 4 risks, 6 conflicting clauses and 97% of quotes verified, open on an intellectual property ownership conflict",
    ),
    tags: ["Next.js", "FastAPI", "MongoDB", "AI"],
    caseStudy: "/work/lexita-ai",
    // Not deployed yet. Add `link` here and `live` in case-studies.ts once there is a public URL.
  },
  {
    title: "Barista Website Redesign",
    logo: projectLogos.barista,
    category: "Web Application",
    description: "A website redesign for the Sri Lankan brand Barista website developed using Framer.",
    image: shot(barista, baristaSmall, "Barista redesign on a laptop: an orange hero with the Barista wordmark repeated behind an iced caramel drink, built in Framer"),
    tags: ["Framer"],
    link: "https://barista-redesign.framer.website/",
    caseStudy: "/work/barista",
  },
  {
    title: "Bing Chun Website Redesign",
    logo: projectLogos.bingChun,
    category: "Web Application",
    description: "A website developed using Framer as a redesign for the current website of the brand Bing Chun.",
    image: shot(bingChun, bingChunSmall, "Bing Chun redesign on a laptop with the headline “Freshly shaken bubble tea & cream”, beside a signature teas menu page"),
    tags: ["Framer"],
    link: "https://bing-chun-redesign.framer.website/",
    caseStudy: "/work/bing-chun",
  },
  {
    title: "PDF-Swami",
    logo: projectLogos.pdfSwami,
    category: "Web Application",
    description:
      "A modern PDF editor with a sleek interface, built using React, TypeScript, and Tailwind CSS. It offers features like text editing, annotations, and form filling, all powered by a custom PDF rendering engine for smooth performance.",
    image: shot(pdfSwami, pdfSwamiSmall, "PDF-Swami on a laptop with the headline “Free Forever & Private”, beside a PDF being converted to Word and text"),
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    link: "https://pdfswami.vercel.app/",
    caseStudy: "/work/pdf-swami",
  },
  {
    title: "LifeLk",
    logo: projectLogos.lifeLk,
    category: "Web Application",
    description:
      "A modern web dashboard built for Sri Lankans to access daily essential information in one place. View weather, fuel updates, exchange rates, holidays, news, and other useful live data through public APIs.",
    image: shot(lifeLk, lifeLkSmall, "LifeLk dashboard on a laptop showing a weather forecast panel and a fuel status and station tracker"),
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    link: "https://life-lk.vercel.app/",
  },
  {
    title: "Caffe Website",
    category: "Web Application",
    description:
      "A real-time website for a local cafe, featuring dynamic menu updates, online ordering, and a custom CMS. Built with React, Tailwind CSS, and Vite for lightning-fast performance.",
    image: shot(cafe, cafeSmall, "Ceylon Coffee Club cafe website on a laptop with the headline “Where Colombo’s Heritage Meets Modern Roast”"),
    tags: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Vite"],
  },
  {
    title: "Restaurant Website",
    category: "Web Application",
    description:
      "A responsive website for a local restaurant, featuring a modern design, online reservation system, and integrated social media feeds. Built with React, Tailwind CSS, and Vite.",
    image: shot(restaurant, restaurantSmall, "Ceylon Lagos by Gemigedara restaurant website on a laptop, with a lakeside dining photo and a Reserve a Table button"),
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Netlify"],
  },
  {
    title: "Hotzy Sauce Redesign",
    logo: projectLogos.hotzy,
    category: "Web Application",
    description: "A fan made, SEO-optimized headless product website for the local hot sauce brand.",
    image: shot(hotzy, hotzySmall, "Hotzy hot sauce website on a laptop with the headline “Pure taste. Pure Promise.” beside a Snake Bite sauce bottle"),
    tags: ["Next.js", "Tailwind CSS", "Vercel"],
  },
  {
    title: "Damro Furniture Redesign",
    category: "Web Application",
    description:
      "A modern, responsive website for a furniture retailer, featuring product showcases, online quoting, and seamless integration with their inventory management system. Built with React, Tailwind CSS, and Vite.",
    image: shot(damro, damroSmall, "Damro furniture store page on a laptop listing a velvet sofa, an oak dining table and a leather recliner with prices"),
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    title: "Wisepath Web Application",
    logo: projectLogos.wisepath,
    category: "Web Application",
    description:
      "A web application for an online learning platform, featuring interactive courses, progress tracking, and a modern UI. Built with React, TypeScript, and Tailwind CSS.",
    image: shot(wisepath, wisepathSmall, "Wisepath Education web app on a laptop showing teacher selection cards and subject filters"),
    tags: ["React", "TypeScript", "Tailwind CSS", "C# .Net"],
    link: "https://wisepath.lk",
  },
  {
    title: "Wisepath Mobile Application",
    logo: projectLogos.wisepath,
    category: "Mobile Application",
    description: "The mobile application for Wisepath institute.",
    image: shot(wisepathMobile, wisepathMobileSmall, "Two phones showing the Wisepath Education mobile app: the splash screen and the phone-number sign-up screen", 1070, 587),
    tags: ["React", "TypeScript", "Tailwind CSS", "C# .Net"],
    // The APK URL (wisepath.lk/wp-content/uploads/2025/12/wisepath_android.apk) returned 404 and
    // wisepath.lk publishes no replacement. Restore `link` + `linkLabel: "Download APK"` once one exists.
  },
];

export type Job = {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
};

// Employment history — mirrors the CV (most recent first).
export const experience: Job[] = [
  {
    period: "Mar 2026 — Aug 2026",
    role: "Software Engineer / Android Developer",
    company: "KAL",
    location: "Colombo, Sri Lanka",
    description:
      "Developed frontend applications for Android Smart POS devices and payment solutions, working across user interfaces, transaction workflows, device integrations, and production debugging.",
  },
  {
    period: "Nov 2024 — Mar 2026",
    role: "Associate Software Engineer",
    company: "Xenosys Software Solutions",
    location: "Colombo, Sri Lanka",
    description:
      "Worked across web and mobile application development, with a primary focus on React Native, TypeScript, .NET, SQL, and frontend-backend integration.",
  },
  {
    period: "Aug 2024 — Nov 2024",
    role: "Associate React Native Developer",
    company: "Agro World",
    location: "Colombo, Sri Lanka",
    description:
      "Designed and developed mobile applications to enhance farmers' agricultural productivity, collaborating with cross-functional teams to implement user-friendly interfaces and integrate advanced features.",
  },
  {
    period: "Feb 2023 — Aug 2023",
    role: "Software Quality Assurance Intern",
    company: "AFFINITI Innovations",
    location: "Colombo, Sri Lanka",
    description:
      "Supported the QA team with manual testing and test case writing for the CRM project developed by Affiniti Innovations.",
  },
];
