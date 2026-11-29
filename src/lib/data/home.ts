export const heroStats = [
  { end: 4, suffix: "plus" as const, title: "Years Of Experience" },
  { end: 20, suffix: "plus" as const, title: "Projects Completed" },
  { end: 99, suffix: "percent" as const, title: "Client Satisfaction" },
];

export const resumeItems = [
  { years: "2026 - Present", role: "Full-Stack Developer", company: "Devnnova" },
  { years: "2025", role: "Full-Stack Developer", company: "TechVerse" },
  { years: "2023 - 2025", role: "Web Developer", company: "Ecobank Nigeria" },
  { years: "2020 - 2022", role: "UI/UX Designer", company: "Hephzibah Edutech" },
];

export const services = [
  { number: "01.", title: "Website Design & Development" },
  { number: "02.", title: "Brand Identity Design" },
  { number: "03.", title: "UI/UX & Product Design" },
  { number: "04.", title: "Responsive Front-End Development" },
];

export const skills = [
  { img: "/assets/images/skills/skill1.png", name: "React / Next.js", percent: "95%" },
  { img: "/assets/images/skills/skill3.png", name: "Node.js / NestJS", percent: "92%" },
  { img: "/assets/images/skills/skill4.png", name: "TypeScript", percent: "93%" },
  { img: "/assets/images/skills/skill5.png", name: "Figma / UI Design", percent: "88%" },
  { img: "/assets/images/skills/skill6.png", name: "PostgreSQL / MongoDB", percent: "87%" },
];

export const featuredProjects = [
  {
    img: "/assets/images/projects/knight-studio.jpg",
    category: "Studio Website",
    title: "KNIGHT",
    href: "https://knight-concept-atelier.lovable.app",
    desc: "A portfolio website for an independent Irish web design studio, showcasing its work and services and giving prospective clients a way to get in touch.",
  },
  {
    img: "/assets/images/projects/gold-and-blade.jpg",
    category: "Booking Website",
    title: "Gold & Blade",
    href: "https://gilded-chair-booking-house.lovable.app",
    desc: "A barbershop website where customers can browse services and prices and book appointments online.",
  },
];

export const testimonials = [
  {
    img: "/assets/images/testimonials/author1.png",
    text: "Prosper took our idea from a rough sketch to a live product: design, build and launch, without us needing anyone else.",
    name: "Startup Founder",
    role: "Founder",
  },
  {
    img: "/assets/images/testimonials/author2.png",
    text: "Fast, communicative and end-to-end. The new site is cleaner, faster and far easier for our customers to use.",
    name: "Operations Lead",
    role: "Business Owner",
  },
];

export const pricing = [
  {
    title: "Launch Pack",
    save: "Best for new businesses",
    price: "1,000",
    features: [
      { label: "Logo & Brand Kit", enabled: true },
      { label: "5-Page Business Website", enabled: true },
      { label: "Social Profiles Setup", enabled: true },
      { label: "UI/UX Design (Figma)", enabled: false },
      { label: "Ongoing Support", enabled: false },
    ],
  },
  {
    title: "Startup Pack",
    save: "Most popular",
    price: "4,000",
    features: [
      { label: "Logo & Brand Kit", enabled: true },
      { label: "Business Website", enabled: true },
      { label: "Social Profiles Setup", enabled: true },
      { label: "UI/UX Design (Figma)", enabled: true },
      { label: "Ongoing Support", enabled: true },
    ],
  },
  {
    title: "Growth Retainer",
    save: "Monthly",
    price: "300",
    features: [
      { label: "Site Updates & Support", enabled: true },
      { label: "New Design Assets", enabled: true },
      { label: "Performance & Accessibility Fixes", enabled: true },
      { label: "Content Updates", enabled: true },
      { label: "Priority Response", enabled: true },
    ],
  },
];

export const blogPosts = [
  {
    img: "/assets/images/blog/blog1.png",
    tags: ["UI/UX", "Web"],
    title: "Five UI/UX Fixes That Make Small Business Websites Convert",
    date: "July 2026",
  },
  {
    img: "/assets/images/blog/blog2.png",
    tags: ["Web", "Branding"],
    title: "Why Your Startup Needs A Website Before Anything Else",
    date: "July 2026",
  },
];

export const clientLogos = Array.from({ length: 10 }, (_, i) => ({
  img: `/assets/images/client-logos/client-logo${i + 1}.png`,
}));
