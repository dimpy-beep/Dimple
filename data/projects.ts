const fr = (id: string) => `https://framerusercontent.com/images/${id}`;
const imgs = (name: string, ids: string[]) => ids.map((id, i) => ({ src: fr(id), alt: `${name} design screen ${i + 1}` }));

export const categories = ["Mobile Applications", "Web Apps & Dashboards", "SaaS / Enterprise", "Website Design", "E-commerce"] as const;

export type Section = { title: string; body?: string; points?: string[]; images?: { src: string; alt: string }[]; placeholder?: string; wide?: boolean };
export type Project = {
  slug: string; cover?: string; name: string; categories: string[]; description: string;
  images: { src: string; alt: string }[]; prototypes?: { label: string; url: string }[];
  caseStudy?: Section[];
};

export const projects: Project[] = [
  { slug: "sociohood", name: "SocioHood", categories: ["Mobile Applications", "Web Apps & Dashboards"],
    description: "A smart society management app and admin dashboard that brings complaints, visitors, notices and emergency contacts into one place.",
    images: imgs("SocioHood", ["yXJlsP8prIKS3vU7BjYCIMIrhc.png","FhRfyBp9nScNSIwAQ0si3hxnlgo.jpeg","emvb15epHeROoZQNxpGllojdQjs.jpeg","Ef11ktlHg4PeVP0toQkPSWgvSU.jpeg","hZqZuoPMjZW3zMF1Dy9eRX9kw.jpeg","LqgKlEjGlObbQXnajxhAwAJBA.jpeg","My7bl8xQdoVxwwrwjPffwOwUoU.jpeg","jCibxwwJrD94mdi2HCvtOdNeVCo.png","mUqcjHozHc7fYWfgcrBgDCdqY.png"]),
    caseStudy: [
      { title: "Project overview", body: "SocioHood is a smart society management app that simplifies daily community life. From complaint resolution and visitor management to notices and emergency contacts, it brings everything residents need into one easy-to-use platform." },
      { title: "Problem and solution", points: ["Problem: residents struggled with an outdated and confusing interface.", "Solution: a seamless, user-friendly experience for residents, with a dashboard for admins."] },
      { title: "My role and responsibilities", body: "I was the UI/UX designer on SocioHood, taking it from research to final screens for both the resident app and the admin dashboard.", points: [
        "Ran user research: interviewed residents about everyday society problems, prepared the questionnaire and recorded their responses.",
        "Reviewed competing apps (MyGate, Societynotebook, Adda 360) to find usability and performance gaps.",
        "Turned the findings into pain points, goals, triggers and motivations to guide the design.",
        "Mapped the structure with a sitemap and user flows to check the journey and fix break points early.",
        "Created low-fidelity wireframes, then high-fidelity screens for the resident app.",
        "Chose colours from a mood board and fonts from Google Fonts that work on both iOS and Android.",
        "Designed the admin dashboard for tracking complaints, approvals and residents." ] },
      { title: "Research: primary", body: "I interviewed a few people about the problems they face in their society, prepared a questionnaire and recorded their statements for later reference." },
      { title: "Research: secondary insights", points: ["Awareness of competing apps in the market, such as MyGate, Societynotebook and Adda 360.", "Confusing interfaces where users get lost in the app.", "The purpose of the app is not served.", "Slow and laggy performance.", "Gaps in complaint resolution."] },
      { title: "Defining the problem", body: "I grouped the insights into smaller segments: pain points, goals, triggers and motivations." },
      { title: "Information architecture and flows", body: "A sitemap of every screen helped me check the product flow, understand the user journey and spot break points early.", images: imgs("SocioHood structure and site flows", ["g5C3LYDFexVIzAxP9niBVR3oaRE.png"]), wide: true },
      { title: "Design decisions", points: ["Colours came from a mood board of references related to the product.", "Fonts were chosen from Google Fonts for reliable rendering on both iPhone and Android."] },
      { title: "Final UI screens", images: imgs("SocioHood app", ["FhRfyBp9nScNSIwAQ0si3hxnlgo.jpeg","emvb15epHeROoZQNxpGllojdQjs.jpeg","Ef11ktlHg4PeVP0toQkPSWgvSU.jpeg","hZqZuoPMjZW3zMF1Dy9eRX9kw.jpeg","LqgKlEjGlObbQXnajxhAwAJBA.jpeg","My7bl8xQdoVxwwrwjPffwOwUoU.jpeg"]) },
      { title: "Admin dashboard", body: "A central view for admins and society managers to track complaints, monitor approvals, manage residents and see insights.", images: imgs("SocioHood admin dashboard", ["jCibxwwJrD94mdi2HCvtOdNeVCo.png"]), wide: true },
      { title: "Challenges and learnings", body: "Not every society works the same way. Commercial and residential societies have different needs, and a residential society needs more modules and features to support residents' day-to-day lives than a commercial one does.", points: [
        "Challenge: a single feature set doesn't suit every type of society, so choosing the right modules mattered.",
        "Learning: understand how a society type actually works before deciding its features, because daily needs should drive the modules a product offers." ] },
    ] },
  { slug: "doggotel", name: "Doggotel", categories: ["Mobile Applications", "Web Apps & Dashboards"],
    description: "A pet boarding management and booking app with a companion dashboard.",
    images: imgs("Doggotel", ["PwZRZZvQp4O9PeLrWICGzcDBT0.png","tmQqDu15owbRtYZ7EbbDQNPowU4.png"]),
    prototypes: [
      { label: "Prototype 1", url: "https://www.figma.com/proto/qvdXGH7GgCJJ7TxlCSifr2/my-file?node-id=2129-2397&viewport=-1425%2C3264%2C0.44&t=11TpGWLuiHpu0z14-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1" },
      { label: "Prototype 2", url: "https://www.figma.com/proto/qvdXGH7GgCJJ7TxlCSifr2/my-file?node-id=2138-4149&viewport=292%2C701%2C0.08&t=VfLRol3O46mPuGzE-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1" } ],
    caseStudy: [
      { title: "Project overview", body: "Doggotel is a pet boarding app for pet parents, admins, staff and super admins, built to handle the day-to-day activities of a boarding house in one place." },
      { title: "Problem statement", body: "Doggotel makes boarding easy, with trial sessions for first-time bookings so the boarding house can check whether a pet is comfortable staying there. It also helps pet parents keep track of all their pets in one place, see each pet's status and stay updated on vaccinations." },
      { title: "My role and responsibilities", body: "As the UI/UX designer, I created a simple, easy and interactive app and web dashboard so users can find everything quickly." },
      { title: "Target users", points: ["Pet parents and pet owners", "Boarding house staff", "Admins and super admins"] },
      { title: "Research and insights", body: "I found that not every pet is suited to a boarding house. Some pets are too aggressive to stay alongside other pets, so a trial session helps owners and staff figure out whether boarding will work before a full booking." },
      { title: "Final UI screens", images: imgs("Doggotel", ["PwZRZZvQp4O9PeLrWICGzcDBT0.png","tmQqDu15owbRtYZ7EbbDQNPowU4.png"]), wide: true },
      { title: "Challenges", body: "The biggest challenge was designing the product from scratch for three different audiences: the app for pet parents, and separate experiences for staff and admins." },
      { title: "Tools I used", points: ["Canva: logos and a few graphics", "Framer: interactive web design", "ChatGPT: secondary research and insights", "Claude: creating flows, keeping the design system in one place and creating designs"] },
    ] },
  { slug: "wizyards", name: "Wizyards", categories: ["Website Design", "Web Apps & Dashboards"], description: "A real estate website and dashboard.",
    images: imgs("Wizyards", ["gSPRHObPkAN9W6EULbzu1j7YVA.png","VBhFUHGnwOPPyxsGCGEMyhhaQY.png","ueDOU93z0c03nRTSFDPP1sKRIY.png"]) },
  { slug: "translogix-titans", cover: "/projects/translogix-titans/cover.jpg", name: "TransLogix Titans", categories: ["Web Apps & Dashboards", "SaaS / Enterprise"], description: "A cargo import and export tracking dashboard for logistics teams, covering shipments, documents, live maps and analytics.",
    images: [
      { src: "/projects/translogix-titans/01-dashboard.png", alt: "TransLogix Titans: Dashboard with order info, shipment overview and recently delivered" },
      { src: "/projects/translogix-titans/02-login.png", alt: "TransLogix Titans: Log in screen" },
      { src: "/projects/translogix-titans/03-notifications.png", alt: "TransLogix Titans: Notification panel" },
      { src: "/projects/translogix-titans/04-cargo-list.png", alt: "TransLogix Titans: Cargo list with status tabs" },
      { src: "/projects/translogix-titans/05-cargo-list-filters.png", alt: "TransLogix Titans: Cargo list with counts per status" },
      { src: "/projects/translogix-titans/06-create-cargo.png", alt: "TransLogix Titans: Create cargo form" },
      { src: "/projects/translogix-titans/07-cargo-details.png", alt: "TransLogix Titans: Cargo details and tracking timeline" },
      { src: "/projects/translogix-titans/08-cargo-documents.png", alt: "TransLogix Titans: Cargo documents" },
      { src: "/projects/translogix-titans/09-cargo-map.png", alt: "TransLogix Titans: Live cargo map" },
      { src: "/projects/translogix-titans/10-analytics.png", alt: "TransLogix Titans: Analytics overview" },
    ] },
  { slug: "procam-group", cover: "/projects/procam-group/cover.jpg", name: "Procam Group", categories: ["Website Design"], description: "A corporate website for a logistics and warehousing company, covering services, infrastructure, technology, industries served and blogs.",
    images: [
      { src: "/projects/procam-group/01-homepage.jpg", alt: "Procam Group website: Homepage" },
      { src: "/projects/procam-group/02-about-us.jpg", alt: "Procam Group website: About us" },
      { src: "/projects/procam-group/03-services.jpg", alt: "Procam Group website: Services" },
      { src: "/projects/procam-group/04-infrastructure.jpg", alt: "Procam Group website: Infrastructure" },
      { src: "/projects/procam-group/05-technology.jpg", alt: "Procam Group website: Technology" },
      { src: "/projects/procam-group/06-industries-served.jpg", alt: "Procam Group website: Industries served" },
      { src: "/projects/procam-group/07-blogs.jpg", alt: "Procam Group website: Blogs" },
      { src: "/projects/procam-group/08-blog-details.jpg", alt: "Procam Group website: Blog details" },
      { src: "/projects/procam-group/09-contact-us.jpg", alt: "Procam Group website: Contact us" },
    ] },
  { slug: "green-earth-organics", cover: "/projects/green-earth-organics/cover.jpg", name: "Green Earth Organics", categories: ["Website Design", "E-commerce"], description: "An organic food e-commerce website with shop, product, cart, checkout, wishlist, combo deals, blogs and contact pages.",
    images: [
      { src: "/projects/green-earth-organics/01-homepage.jpg", alt: "Green Earth Organics website: Homepage" },
      { src: "/projects/green-earth-organics/02-shop-now.jpg", alt: "Green Earth Organics website: Shop Now with filters" },
      { src: "/projects/green-earth-organics/03-product-details.jpg", alt: "Green Earth Organics website: Product details" },
      { src: "/projects/green-earth-organics/04-cart.jpg", alt: "Green Earth Organics website: Cart" },
      { src: "/projects/green-earth-organics/05-account-login.jpg", alt: "Green Earth Organics website: Account login" },
      { src: "/projects/green-earth-organics/06-verify-otp.jpg", alt: "Green Earth Organics website: Verify OTP" },
      { src: "/projects/green-earth-organics/07-checkout.jpg", alt: "Green Earth Organics website: Checkout with address and payment" },
      { src: "/projects/green-earth-organics/08-wishlist.jpg", alt: "Green Earth Organics website: Wishlist" },
      { src: "/projects/green-earth-organics/09-combo-deals.jpg", alt: "Green Earth Organics website: Combo deals" },
      { src: "/projects/green-earth-organics/10-about-us.jpg", alt: "Green Earth Organics website: About us" },
      { src: "/projects/green-earth-organics/11-blogs.jpg", alt: "Green Earth Organics website: Blogs" },
      { src: "/projects/green-earth-organics/12-blog-details.jpg", alt: "Green Earth Organics website: Blog details" },
      { src: "/projects/green-earth-organics/13-contact-us.jpg", alt: "Green Earth Organics website: Contact us" },
    ] },
  { slug: "attendance-leave", name: "Attendance & Leave Management", categories: ["Mobile Applications"], description: "A mobile app for tracking attendance and managing leave.",
    images: Array.from({ length: 11 }, (_, i) => ({ src: `/projects/attendance-leave/screen-${String(i + 1).padStart(2, "0")}.jpg`, alt: `Attendance and leave app screen ${i + 1}` })) },
  { slug: "website-designs", name: "Website Designs", categories: ["Website Design"], description: "A set of website designs.",
    images: imgs("Website design", ["ZgPcILZ56VSt42SDUgrAHII08.png","O1qem9C01jdIoiMpZSNc3DQf030.png","6L7eifyJjtEzidHHtPeVcu1h4.png"]) },
  { slug: "ecommerce-website", name: "E-commerce Website", categories: ["E-commerce", "Website Design"], description: "An e-commerce website design.",
    images: imgs("E-commerce website", ["epfPXFBKi9mHkAIpsFzd0V5yIY.png","TrMGnW0abV5LUIsUwmsiCk2R9M.png","aNZ7Y2BRkfr5djfNUUMAlhPgyLo.png"]) },
];
