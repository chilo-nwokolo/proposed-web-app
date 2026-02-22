export interface CaseStudy {
  slug: string
  title: string
  client: string
  industry: string
  tags: string[]
  summary: string
  heroImage: string
  problem: string
  approach: string
  solution: string
  metrics: { label: string; value: string; description: string }[]
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "techflow-dashboard",
    title: "Redesigning the Onboarding Experience for a B2B SaaS Platform",
    client: "TechFlow",
    industry: "B2B SaaS",
    tags: ["B2B", "Product Design", "Engineering", "SaaS"],
    summary:
      "TechFlow's onboarding flow was losing 60% of trial users before activation. We redesigned the entire experience and rebuilt it from scratch, cutting time-to-value by 40%.",
    heroImage: "/images/case-studies/techflow-hero.jpg",
    problem:
      "TechFlow had a powerful analytics platform, but new users were overwhelmed by the complexity. Trial-to-paid conversion was stuck at 8%, well below industry benchmarks. The onboarding flow was designed by engineers and hadn't been updated since launch. Users were dropping off after sign-up, never reaching the 'aha moment' that demonstrated the product's value.",
    approach:
      "We started with a deep-dive into user behavior data and conducted 15 interviews with churned trial users to understand exactly where and why they were dropping off. We mapped the ideal user journey, identified the minimum path to value, and designed a progressive onboarding experience that guided users to their first insight within 10 minutes. We built it iteratively, testing each step with real users before moving to the next.",
    solution:
      "A completely redesigned onboarding flow featuring an interactive setup wizard, contextual tooltips, sample data experiences, and a personalized dashboard that adapts based on the user's role and goals. We also built an internal analytics dashboard so the TechFlow team could monitor onboarding health metrics in real-time and iterate on their own.",
    metrics: [
      {
        label: "Time-to-Value",
        value: "-40%",
        description: "Reduced from 45 min to 12 min average",
      },
      {
        label: "Trial Conversion",
        value: "2.4x",
        description: "From 8% to 19% trial-to-paid conversion",
      },
      {
        label: "User Activation",
        value: "+67%",
        description: "Users completing core setup increased from 34% to 57%",
      },
    ],
    testimonial: {
      quote:
        "Glovez Creative didn't just make our onboarding prettier — they fundamentally changed how users experience our product for the first time. The impact on our conversion rate was immediate.",
      author: "Sarah Chen",
      role: "CEO, TechFlow",
    },
  },
  {
    slug: "scaleup-automation",
    title: "Automating Operations for a High-Growth Logistics Company",
    client: "ScaleUp Logistics",
    industry: "Logistics",
    tags: ["Automation", "Systems", "Operations", "Logistics"],
    summary:
      "ScaleUp's ops team was spending 30+ hours per week on manual data entry and coordination. We built an integrated system that automated 80% of their repetitive workflows.",
    heroImage: "/images/case-studies/scaleup-hero.jpg",
    problem:
      "ScaleUp Logistics was growing fast — 3x revenue in 18 months — but their operations hadn't scaled with them. The team was juggling data across spreadsheets, email, Slack, and three different SaaS platforms. Order processing, driver coordination, and client reporting were almost entirely manual. Errors were increasing, team burnout was real, and they were about to hire 4 more ops staff just to keep up.",
    approach:
      "We conducted a week-long operations audit, shadowing the team and documenting every workflow, tool, and handoff point. We identified 23 repetitive processes that were candidates for automation, prioritized them by impact and feasibility, and built an incremental automation roadmap. We started with the highest-impact, lowest-risk automations and expanded from there.",
    solution:
      "A custom operations hub built on top of their existing tools (Airtable, Slack, Google Workspace) connected through automated workflows. Order intake, driver assignment, status updates, and client reporting now happen automatically. We also built a custom dashboard that gives the ops team real-time visibility into every active order without checking multiple systems.",
    metrics: [
      {
        label: "Manual Work",
        value: "-80%",
        description: "From 30+ hours/week to under 6 hours",
      },
      {
        label: "Processing Errors",
        value: "-90%",
        description: "Automated validation eliminated most data entry errors",
      },
      {
        label: "Hiring Avoided",
        value: "$240K",
        description: "Avoided 4 new ops hires in the first year",
      },
    ],
    testimonial: {
      quote:
        "The systems they built for us eliminated 20 hours of manual work per week. That's not a nice-to-have — that's transformational for a team our size.",
      author: "Marcus Rivera",
      role: "COO, ScaleUp Logistics",
    },
  },
  {
    slug: "dataprime-growth",
    title: "Building a Conversion Engine for a Data Analytics Startup",
    client: "DataPrime",
    industry: "Fintech",
    tags: ["Fintech", "Growth", "Conversion", "Design System"],
    summary:
      "DataPrime's website was getting traffic but not converting. We rebuilt their marketing site, optimized the funnel, and implemented analytics — resulting in 3.5x more demo requests.",
    heroImage: "/images/case-studies/dataprime-hero.jpg",
    problem:
      "DataPrime had a strong product and was investing in content marketing, driving 15,000+ monthly visitors to their site. But the conversion rate was just 0.3% — well below the B2B SaaS benchmark of 2-3%. The website was generic, the messaging was feature-focused rather than outcome-focused, and there was no clear path from landing to booking a demo. They were essentially burning their marketing budget.",
    approach:
      "We ran a full conversion audit: heatmaps, session recordings, user interviews, and competitive analysis. We identified three core issues: unclear positioning, too many CTAs competing for attention, and no social proof above the fold. We redesigned the site around a single conversion goal (book a demo) and built a messaging framework based on customer pain points rather than product features.",
    solution:
      "A completely rebuilt marketing site with a clear value proposition, social proof, structured case studies, and a streamlined demo booking flow. We implemented proper analytics (GA4 + custom events), built an A/B testing framework, and set up automated lead scoring that feeds directly into their CRM. The site now acts as their primary sales tool, not just a brochure.",
    metrics: [
      {
        label: "Demo Requests",
        value: "3.5x",
        description: "From 45 to 158 qualified demo requests per month",
      },
      {
        label: "Conversion Rate",
        value: "1.8%",
        description: "From 0.3% to 1.8% visitor-to-demo conversion",
      },
      {
        label: "Sales Cycle",
        value: "-30%",
        description:
          "Better-qualified leads shortened average deal close time",
      },
    ],
    testimonial: {
      quote:
        "What sets Glovez Creative apart is their focus on outcomes. Every decision was tied back to business impact, not just aesthetics.",
      author: "Priya Patel",
      role: "VP Product, DataPrime",
    },
  },
]

export const caseStudyTags = [
  "All",
  "B2B",
  "Fintech",
  "Automation",
  "Design System",
  "SaaS",
  "Growth",
  "Product Design",
  "Engineering",
  "Systems",
  "Operations",
  "Logistics",
  "Conversion",
]
