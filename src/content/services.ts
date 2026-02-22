export interface Service {
  id: string
  title: string
  subtitle: string
  description: string
  whoItsFor: string[]
  problems: string[]
  deliverables: string[]
  timeline: string
  icon: string
}

export const services: Service[] = [
  {
    id: "product",
    title: "Product Clarity & MVP Launch",
    subtitle: "Turn ideas into validated, launch-ready digital products.",
    description:
      "We help you move from concept to confidence. Through product strategy, user research, and lean development, we validate your idea, define the right scope, and build an MVP that real users actually want — not just a spec doc that collects dust.",
    whoItsFor: [
      "Founders building their first digital product",
      "Teams that need to validate an idea before scaling investment",
      "Companies launching new product lines or digital offerings",
      "Businesses rebuilding legacy products that no longer serve them",
    ],
    problems: [
      "You have a product idea but don't know where to start",
      "Previous builds burned budget without delivering value",
      "You need to validate market demand before committing fully",
      "Your existing product has low adoption or high churn",
    ],
    deliverables: [
      "Product strategy & vision definition",
      "User research & competitive analysis",
      "UI/UX design with interactive prototypes",
      "MVP development & deployment",
      "Launch strategy & user onboarding",
      "Post-launch iteration based on real data",
    ],
    timeline: "8–16 weeks for MVP, 3–6 months for full product builds",
    icon: "Rocket",
  },
  {
    id: "digital",
    title: "Digital Presence & Experience Transformation",
    subtitle: "Build websites and platforms that attract, engage, and convert.",
    description:
      "Your digital presence is your most important sales tool. We design and build websites, landing pages, and platforms that don't just look good — they're engineered to convert visitors into customers, with clear messaging, intuitive UX, and performance-optimized code.",
    whoItsFor: [
      "Companies whose website isn't generating enough leads or sales",
      "Brands that have outgrown their current website or platform",
      "Marketing teams that need landing pages that actually convert",
      "Businesses rebranding or repositioning in their market",
    ],
    problems: [
      "Your website gets traffic but doesn't convert visitors into customers",
      "Your online presence doesn't reflect the quality of your business",
      "You're losing credibility to competitors with better digital experiences",
      "Your current site is slow, outdated, or impossible to update",
    ],
    deliverables: [
      "Conversion audit & messaging strategy",
      "UI/UX design & brand system",
      "Responsive website development",
      "SEO optimization & performance tuning",
      "Analytics setup & conversion tracking",
      "Launch support & ongoing optimization",
    ],
    timeline: "6–12 weeks for websites, 3–5 months for full platforms",
    icon: "Globe",
  },
  {
    id: "systems",
    title: "Business Systems & Automation",
    subtitle: "Streamline operations, reduce manual work, and scale efficiently.",
    description:
      "We build the systems, workflows, and automations that eliminate the busywork holding your team back. From disconnected tools to manual processes, we design integrated solutions that let your team focus on high-value work instead of data entry and coordination.",
    whoItsFor: [
      "Operations leaders drowning in spreadsheets and manual processes",
      "Growing teams whose tools can't keep up with their scale",
      "Companies spending too much time on coordination and data entry",
      "Businesses ready to connect their disconnected SaaS stack",
    ],
    problems: [
      "Your team spends hours on repetitive, manual tasks every week",
      "Data lives in silos across multiple disconnected tools",
      "Onboarding new team members takes weeks because nothing is documented or automated",
      "You're paying for 10 SaaS tools that should be one system",
    ],
    deliverables: [
      "Workflow audit & automation roadmap",
      "Custom internal tools & dashboards",
      "API integrations & data pipelines",
      "Process automation (n8n, Zapier, custom)",
      "Documentation & team training",
      "Ongoing support & optimization",
    ],
    timeline: "4–12 weeks depending on scope and number of integrations",
    icon: "Cog",
  },
]
