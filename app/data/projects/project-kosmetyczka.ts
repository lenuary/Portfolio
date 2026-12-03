import type { ProjectItem } from "~/composables/useProjects";

export const project: ProjectItem = {
  slug: "kosmetyczka",
  order: 1,
  title: "Kosmetyczka",
  summary:
    "A responsive website for a beauty salon, designed to showcase skincare and aesthetic treatments in a calm, inviting atmosphere.",
  details:
    "A modern beauty studio website that presents treatments clearly, builds trust before a client's first visit and guides visitors toward effortless appointment booking.",
  role: "Web Developer",
  timeline: "2026",
  status: "Completed",
  image: "/project-kosmetyczka.png",
  cardBg: "bg-zinc-900 border border-zinc-800",
  stack: ["Nuxt", "Vue 3", "TypeScript", "Tailwind CSS"],
  liveUrl: "https://kosmetyczka.netlify.app/",
  githubUrl: "https://github.com/lenuary/kosmetyczka",
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Kosmetyczka is a modern website concept for an intimate beauty studio, created to present treatments clearly and build trust before a client's first visit. The platform introduces the salon's philosophy, treatment categories, transparent pricing, and verified client testimonials.",
        "The project combines a warm, refined visual identity with a clear content structure, helping visitors explore available services and easily schedule an appointment.",
      ],
    },
    {
      heading: "Design & Implementation",
      paragraphs: [
        "The interface was designed around a calm, editorial-inspired aesthetic, pairing serif and sans-serif typography, soft warm tones, and subtle motion to reflect relaxation and professional care.",
        "The website includes dedicated sections for the salon's story, categorized treatments with expandable details and prices (face, hands and feet, body, brows and lashes), client reviews, and location details with opening hours. The layout is fully responsive, ensuring an intuitive browsing and booking experience across desktop and mobile devices.",
      ],
    },
  ],
  highlights: [
    "Categorized treatment menu with pricing, duration, and expandable details",
    "Calm, trust-building visual identity with subtle background and scroll animations",
    "Dedicated sections for salon philosophy, client reviews, and location/hours",
    "Responsive layout with intuitive navigation and clear booking calls-to-action",
  ],
};
