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
  { name: "Figma", size: "lg", tags: ["Wireframes", "High-fidelity screens", "Prototypes"], group: "Design", icon: fr("eHcWZUoQ2rdpCiIODIF4uSgaJQ.png"), text: "My primary design tool. I use it for wireframes, high-fidelity screens and clickable prototypes." },
  { name: "Canva", size: "md", tags: ["Logos", "Graphics"], group: "Design", icon: fr("NUc6L9C6fqCT2DVpeJjRkrP3YC8.png"), text: "I use it to create logos and supporting graphics that complement my interface designs." },
  { name: "Framer", size: "md", tags: ["Interactive web design"], group: "Design", icon: fr("9X1Z8yR5V8MR5qXM9Ow81OL8s.png"), text: "I use it to design interactive, responsive websites and publish them as live pages." },
  { name: "ChatGPT", size: "sm", tags: ["Secondary research"], group: "AI and Productivity", icon: fr("FB9Eo5TNIgUSVxRKjx4cmB2EQ.png"), text: "I use it for secondary research, gathering and organising insights that inform my design decisions." },
  { name: "Claude", size: "sm", tags: ["User flows", "Design system"], group: "AI and Productivity", icon: fr("lcYzl5P6U5RK057UsMdnllvYbY.png"), text: "I use it to create user flows, keep my design system organised in one place and develop design ideas." },
];

// [name, evidenced, size]. evidenced=true means it appears in your portfolio work. size: "lg" | "md" | "sm" sets the pill size (your strongest skills should be "lg").
export const skillGroups = [
  { name: "UX Design", skills: [
    ["User Research", true, "lg"], ["User Interviews", true, "md"], ["User Personas", false, "sm"], ["User Journey Mapping", false, "sm"],
    ["Information Architecture", true, "md"], ["User Flows", true, "lg"], ["Sitemap Creation", true, "sm"], ["Usability Testing", false, "sm"] ] },
  { name: "UI Design", skills: [
    ["Wireframing", true, "lg"], ["High-Fidelity Design", true, "lg"], ["Visual Design", true, "sm"], ["Design Systems", false, "sm"],
    ["Typography", true, "md"], ["Colour Theory", true, "md"], ["Responsive Design", false, "sm"] ] },
  { name: "Interaction Design", skills: [
    ["Prototyping", true, "lg"], ["Interaction Design", false, "sm"], ["Micro-interactions", false, "sm"], ["Navigation Design", false, "sm"], ["User Experience Optimization", false, "sm"] ] },
  { name: "Product Design", skills: [
    ["Problem Solving", true, "md"], ["Requirements Analysis", false, "sm"], ["Competitor Analysis", true, "md"], ["Feature Analysis", false, "sm"], ["Dashboard Design", true, "lg"] ] },
] as { name: string; skills: [string, boolean, "lg" | "md" | "sm"][] }[];

// Hobby photos from your current "Things I Love Doing" area, in order: Hogwarts Legacy, books, game art, Prime Video, beach sunset, portrait.
export const hobbies = [
  ["nznzt10Cbau146zYQT3DDYzEGk.png", "Still waiting for my Hogwarts letter."], ["vvknAhpJ2tbFdoFtAh7WaG9V7XE.png", "One more chapter. Always one more."],
  ["l3EfIO50cSq5bwD0y18cxE6A.png", "Queue up, squad. Game on."], ["6jXdaakVHV6p9TNVlppWu6crtM0.png", "Watchlist: endless. Sleep: optional."],
  ["FFp3R8P74f9r5NLhB89vay7PfM.png", "Sunsets are my reset button."], ["lDsatkb75O8VY6nIEEiUYLh4vpw.jpeg", "Main character energy, no script."],
].map(([id, caption]) => ({ src: fr(id), caption }));

// "How I work" steps, edit freely. Details come from the process described on your portfolio and SocioHood case study.
export const process = [
  { title: "Research", text: "Interviews with users and a review of competing products.", tools: ["ChatGPT"],
    details: ["Primary research: interviews with a few people about the problems they face, backed by a questionnaire and recorded statements.", "Secondary research: studying competing apps to spot confusing interfaces, slow performance and gaps."] },
  { title: "Define", text: "Grouping insights into pain points, goals, triggers and motivations.", tools: [] as string[],
    details: ["After gathering insights, I group them into smaller segments: pain points, goals, triggers and motivations."] },
  { title: "Flows", text: "Sitemaps and user flows to check the journey and catch break points early.", tools: ["Claude"],
    details: ["A sitemap maps every page or screen in the product.", "I use it to check the flow, understand the user journey and fix break points straight away."] },
  { title: "Wireframes", text: "Low-fidelity layouts to settle structure before any visual styling.", tools: ["Figma"],
    details: ["Low-fidelity layouts with menus, sections, boxes and text blocks.", "They help me work out the structure before I build the high-fidelity version."] },
  { title: "UI", text: "A mood board, colours and typography turned into high-fidelity screens.", tools: ["Figma", "Canva"],
    details: ["I build a mood board of pictures and inspiration related to the product to choose colours.", "Fonts come from Google Fonts, which render well on both iPhone and Android."] },
  { title: "Prototype", text: "Clickable Figma prototypes to walk through the experience.", tools: ["Figma"],
    details: ["Prototypes let me test ideas early: does the flow make sense, do users know what to do, does anything feel confusing?", "Fixing problems at this stage is far easier and cheaper than after development starts."] },
];
