export const site = {
  name: "Dimple Verma",
  title: "UI/UX Designer",
  url: "https://YOUR-DOMAIN.vercel.app", // TODO: replace after deploying
  email: "dimpleverma2804@gmail.com",
  linkedin: "https://www.linkedin.com/in/dimple-verma-b6325315a/",
  resume: "https://drive.google.com/file/d/1ceecIU7MRHAKIhjRwoYug4kZKLu9u0Cm/view?usp=drive_link", // or "/resume/Dimple-Verma-Resume.pdf" once added to public/resume
  heroPhoto: "https://framerusercontent.com/images/uKVhL6PE7xUkCpnlWKkQv2tMMBw.jpeg",
  intro: "I'm a UI/UX designer who believes great design happens where logic meets creativity. I love simplifying complex problems into intuitive, user-friendly solutions that not only look good but also work seamlessly. With every project, I aim to design with clarity, purpose, and just the right dash of personality.",
};
export const SHOW_UNCONFIRMED_SKILLS = false; // set true to show skills not yet evidenced in your work

const fr = (id: string) => `https://framerusercontent.com/images/${id}`;

export const tools = [
  { name: "Figma", group: "Design", icon: fr("eHcWZUoQ2rdpCiIODIF4uSgaJQ.png"), text: "My primary design tool. I use it for wireframes, high-fidelity screens and clickable prototypes." },
  { name: "Canva", group: "Design", icon: fr("NUc6L9C6fqCT2DVpeJjRkrP3YC8.png"), text: "I use it to create logos and supporting graphics that complement my interface designs." },
  { name: "Framer", group: "Design", icon: fr("9X1Z8yR5V8MR5qXM9Ow81OL8s.png"), text: "I use it to design interactive, responsive websites and publish them as live pages." },
  { name: "ChatGPT", group: "AI and Productivity", icon: fr("FB9Eo5TNIgUSVxRKjx4cmB2EQ.png"), text: "I use it for secondary research, gathering and organising insights that inform my design decisions." },
  { name: "Claude", group: "AI and Productivity", icon: fr("lcYzl5P6U5RK057UsMdnllvYbY.png"), text: "I use it to create user flows, keep my design system organised in one place and develop design ideas." },
];

// evidenced=true means it appears in your current portfolio's process/tools content
export const skillGroups = [
  { name: "UX Design", skills: [
    ["User Research", true], ["User Interviews", true], ["User Personas", false], ["User Journey Mapping", false],
    ["Information Architecture", true], ["User Flows", true], ["Sitemap Creation", true], ["Usability Testing", false] ] },
  { name: "UI Design", skills: [
    ["Wireframing", true], ["High-Fidelity Design", true], ["Visual Design", true], ["Design Systems", false],
    ["Typography", true], ["Colour Theory", true], ["Responsive Design", false] ] },
  { name: "Interaction Design", skills: [
    ["Prototyping", true], ["Interaction Design", false], ["Micro-interactions", false], ["Navigation Design", false], ["User Experience Optimization", false] ] },
  { name: "Product Design", skills: [
    ["Problem Solving", true], ["Requirements Analysis", false], ["Competitor Analysis", true], ["Feature Analysis", false], ["Dashboard Design", true] ] },
] as { name: string; skills: [string, boolean][] }[];

// Hobby photos from your current "Things I Love Doing" area, in order: Hogwarts Legacy, books, game art, Prime Video, beach sunset, portrait.
export const hobbies = [
  ["nznzt10Cbau146zYQT3DDYzEGk.png", "Still waiting for my Hogwarts letter."], ["vvknAhpJ2tbFdoFtAh7WaG9V7XE.png", "One more chapter. Always one more."],
  ["l3EfIO50cSq5bwD0y18cxE6A.png", "Queue up, squad. Game on."], ["6jXdaakVHV6p9TNVlppWu6crtM0.png", "Watchlist: endless. Sleep: optional."],
  ["FFp3R8P74f9r5NLhB89vay7PfM.png", "Sunsets are my reset button."], ["lDsatkb75O8VY6nIEEiUYLh4vpw.jpeg", "Main character energy, no script."],
].map(([id, caption]) => ({ src: fr(id), caption }));

// "How I work" steps, edit freely. Based on the process shown in your SocioHood case study.
export const process = [
  { title: "Research", text: "Interviews with users and a review of competing products." },
  { title: "Define", text: "Grouping insights into pain points, goals, triggers and motivations." },
  { title: "Flows", text: "Sitemaps and user flows to check the journey and catch break points early." },
  { title: "Wireframes", text: "Low-fidelity layouts to settle structure before any visual styling." },
  { title: "UI", text: "A mood board, colours and typography turned into high-fidelity screens." },
  { title: "Prototype", text: "Clickable Figma prototypes to walk through the experience." },
];
