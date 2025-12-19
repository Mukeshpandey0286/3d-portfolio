import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
  car,
  contact,
  css,
  estate,
  express,
  git,
  github,
  html,
  javascript,
  linkedin,
  mongodb,
  motion,
  mui,
  nextjs,
  nodejs,
  pricewise,
  react,
  redux,
  sass,
  snapgram,
  summiz,
  tailwindcss,
  threads,
  typescript,
} from "../assets/icons";

export const skills = [
  {
    imageUrl: css,
    name: "CSS",
    type: "Frontend",
  },
  {
    imageUrl: express,
    name: "Express",
    type: "Backend",
  },
  {
    imageUrl: git,
    name: "Git",
    type: "Version Control",
  },
  {
    imageUrl: github,
    name: "GitHub",
    type: "Version Control",
  },
  {
    imageUrl: html,
    name: "HTML",
    type: "Frontend",
  },
  {
    imageUrl: javascript,
    name: "JavaScript",
    type: "Frontend",
  },
  {
    imageUrl: mongodb,
    name: "MongoDB",
    type: "Database",
  },
  {
    imageUrl: motion,
    name: "Motion",
    type: "Animation",
  },
  {
    imageUrl: mui,
    name: "Material-UI",
    type: "Frontend",
  },
  {
    imageUrl: nextjs,
    name: "Next.js",
    type: "Frontend",
  },
  {
    imageUrl: nodejs,
    name: "Node.js",
    type: "Backend",
  },
  {
    imageUrl: react,
    name: "React",
    type: "Frontend",
  },
  {
    imageUrl: redux,
    name: "Redux",
    type: "State Management",
  },
  {
    imageUrl: sass,
    name: "Sass",
    type: "Frontend",
  },
  {
    imageUrl: tailwindcss,
    name: "Tailwind CSS",
    type: "Frontend",
  },
  {
    imageUrl: typescript,
    name: "TypeScript",
    type: "Frontend",
  },
];

export const experiences = [
  {
    title: "Full Stack Developer Intern",
    company_name: "Megaminds it solutions",
    icon: starbucks,
    iconBg: "#accbe1",
    date: "June 2024 - December 2024",
    points: [
      "Developed web apps with ReactJS, NextJS, Tailwind, Node.js, Express, MongoDB,reducing development time by 25%",
      "Introduced CI/CD pipelines for three major projects, automating deployment.",
      "Implemented responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Android Developer Intern",
    company_name: "ITGAI Software Solutions",
    icon: tesla,
    iconBg: "#fbc3bc",
    date: "May 2025 - September 2025",
    points: [
      "Independently developed both Admin and User rental applications from scratch.",
      " Worked across frontend (XML) and backend (APIs, data handling).",
      "• Gained hands-on experience in real-world project development, teamcollaboration, and project ownership.",
      " Improved skills in problem-solving, code optimization, and end-to-enddeployment",
    ],
  },
];

export const socialLinks = [
  {
    name: "Contact",
    iconUrl: contact,
    link: "/contact",
  },
  {
    name: "GitHub",
    iconUrl: github,
    link: "https://github.com/Mukeshpandey0286",
  },
  {
    name: "LinkedIn",
    iconUrl: linkedin,
    link: "https://www.linkedin.com/in/mukesh-pandey-b39224211/",
  },
];

export const projects = [
  {
    iconUrl: car,
    theme: "btn-back-red",
    name: "Gamesvilla21 - Digital Game Marketplace",
    description:
      " Designed and developed a digital game marketplace similar to Steam with end-to-end e-commerce features (catalog, cart, checkout, order history). Built an admin panel for managing games, orders, discounts, homepage customization and sales analytics.",
    link: "https://gamesvilla21.shop/",
  },
  {
    iconUrl: threads,
    theme: "btn-back-green",
    name: "EzBazaar",
    description:
      "E-commerce Web App: Online platform for product sales with integrated payment solutions.Admin Panel: Developed a streamlined admin interface for easier management.",
    link: "https://ez-bazaar.vercel.app/",
  },
  {
    iconUrl: pricewise,
    theme: "btn-back-blue",
    name: "Bottelers : Billing Management Website",
    description:
      "Developed a full-stack billing management app with inventory management, bill creation, and automated email notifications, analytics dashboard for real-time insights into sales, revenue, and inventory.",
    link: "https://bottlers.brokoders.com/",
  },
];
