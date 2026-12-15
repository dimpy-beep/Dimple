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
  { name: "Figma", group: "Design", icon: fr("eHcWZUoQ2rdpCiIODIF4uSgaJQ.png"), text: "Wireframes, high-fidelity screens and clickable prototypes." },
  { name: "Canva", group: "Design", icon: fr("NUc6L9C6fqCT2DVpeJjRkrP3YC8.png"), text: "Logos and a few graphics." },
  { name: "Framer", group: "Design", icon: fr("9X1Z8yR5V8MR5qXM9Ow81OL8s.png"), text: "Interactive web design." },
  { name: "ChatGPT", group: "AI and Productivity", icon: fr("FB9Eo5TNIgUSVxRKjx4cmB2EQ.png"), text: "Secondary research and insights." },
  { name: "Claude", group: "AI and Productivity", icon: fr("lcYzl5P6U5RK057UsMdnllvYbY.png"), text: "Creating flows, keeping the design system in one place and creating designs." },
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

// Hobby images from your current "Things I Love Doing" area.
export const hobbies = [
  ["nznzt10Cbau146zYQT3DDYzEGk.png", "A little magic, always. ✨"], ["vvknAhpJ2tbFdoFtAh7WaG9V7XE.png", "Lost in fictional worlds & plot twists. 📚"],
  ["l3EfIO50cSq5bwD0y18cxE6A.png", "Anime, art & a little chaos. 🎨"], ["6jXdaakVHV6p9TNVlppWu6crtM0.png", "My comfort zone? One more episode. 🍿"],
  ["FFp3R8P74f9r5NLhB89vay7PfM.png", "Chasing sunsets and collecting moments. 🌅"], ["lDsatkb75O8VY6nIEEiUYLh4vpw.jpeg", "The creative mind behind the pixels. 💜"],
].map(([id, caption]) => ({ src: fr(id), caption }));
