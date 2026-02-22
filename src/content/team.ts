export interface TeamMember {
  name: string
  role: string
  bio: string
  image: string
  linkedin?: string
  twitter?: string
  github?: string
}

export const team: TeamMember[] = [
  {
    name: "Alex Morgan",
    role: "Founder & Strategy Lead",
    bio: "15 years building digital products and teams at startups and scale-ups. Previously led product at a Series B fintech. Obsessed with the intersection of design, engineering, and business outcomes.",
    image: "/images/team/alex.jpg",
    linkedin: "https://linkedin.com/in/",
    twitter: "https://twitter.com/",
  },
  {
    name: "Jordan Lee",
    role: "Lead Product Designer",
    bio: "Design leader with deep experience in B2B SaaS, fintech, and healthcare. Believes that great design is invisible — it just works. Previously at a top design consultancy.",
    image: "/images/team/jordan.jpg",
    linkedin: "https://linkedin.com/in/",
  },
  {
    name: "Sam Patel",
    role: "Senior Engineer",
    bio: "Full-stack engineer specializing in React, Node.js, and cloud infrastructure. Passionate about building systems that are fast, reliable, and maintainable. Open-source contributor.",
    image: "/images/team/sam.jpg",
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
  },
  {
    name: "Taylor Kim",
    role: "Systems & Automation Lead",
    bio: "Operations and automation specialist who's built workflow systems for logistics, finance, and SaaS companies. Turns 30-step manual processes into one-click automations.",
    image: "/images/team/taylor.jpg",
    linkedin: "https://linkedin.com/in/",
  },
]

export const principles = [
  {
    title: "Outcomes Over Output",
    description:
      "We measure success by business impact, not by how many features we ship. Every decision is anchored to a real metric that matters to your business.",
  },
  {
    title: "Radical Transparency",
    description:
      "No black boxes. You'll always know what we're working on, why we made a decision, and what's coming next. We share the good news and the bad.",
  },
  {
    title: "Speed With Intention",
    description:
      "We move fast, but not recklessly. We ship iteratively, validate continuously, and never sacrifice code quality or user experience for speed alone.",
  },
  {
    title: "Partnership, Not Agency",
    description:
      "We don't just take orders. We challenge assumptions, push back when something won't work, and bring our own expertise to the table. We succeed when you succeed.",
  },
]

export const toolsAndStack = [
  "React / Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Figma",
  "n8n",
  "Vercel",
  "AWS",
  "Stripe",
  "HubSpot",
  "Linear",
]
