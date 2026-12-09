export const caseStudies = [
  {
    id: 1,
    slug: "blossoming-mind-therapies",
    title: "Scaling an ABA Practice with AI-Powered Automation",
    client: "Blossoming Mind Therapies",
    category: "Healthcare",
    excerpt: "How we helped a growing ABA therapy practice scale from 20 to 150 annual patients by automating patient intake and optimizing operations.",
    image: "/logos/blossom.webp",
    date: "2025-11",
    readTime: "5 min read",
    tags: ["CRM", "Automation", "Healthcare"],
    challenge: "Blossoming Mind Therapies was experiencing rapid growth but struggling with manual patient intake processes, time-consuming administrative tasks, and inefficient communication workflows. The CEO needed to focus on hiring therapists and developing programs, not paperwork.",
    solution: "We implemented an integrated workflow solution that automated patient intake forms, streamlined scheduling, and created automated follow-up workflows. We also built tailored AI agents to handle common inquiries 24/7, freeing up staff time for high-value patient interactions.",
    results: [
      "Scaled from 20 to 150 annual patients without proportional operational staff increases",
      "Reduced patient intake time by 60% through automation",
      "Improved response time to inquiries from 24 hours to under 2 hours",
      "Saved 15+ hours per week on administrative tasks"
    ],
    testimonial: {
      quote: "EAA Cap helped us grow our ABA practice from 20 to 150 annual patients. While I focus on hiring and training therapists, developing new programs, and building relationships, EAA Cap provides the tools we need to attract new patients and automate time-consuming tasks, giving me and my team more time to do what we love most.",
      author: "Alex, CEO"
    },
    technologies: ["Amazon Connect", "AI Agents", "Workflow Automation"]
  },
  {
    id: 3,
    slug: "the-alzas-wedding-platform",
    title: "A Wedding Website That Runs Like an Operations Platform",
    client: "The Alzas (EAA Cap internal project)",
    website: { url: "https://www.thealzas.com/", label: "TheAlzas.com" },
    category: "Web & Data Systems",
    excerpt: "When EAA Cap founders Edgar and Clarem planned their destination wedding in Cartagena, we built TheAlzas.com: a bilingual guest experience with a custom RSVP workflow that syncs live into a private guest management dashboard.",
    image: "/logos/thealzas.webp",
    date: "2026-12",
    readTime: "5 min read",
    tags: ["Web Design", "Data Sync", "Bilingual"],
    challenge: "Edgar and Clarem, the owners of EAA Cap, were married in Cartagena, Colombia on November 28, 2026, with guests traveling from more than 10 countries, two languages and a full weekend of events. A standard wedding website and RSVP form would have left responses in one place, the master guest list in another, and hours of manual reconciliation between them. Every headcount for catering, transport and the beach club depended on those lists agreeing. The hardest constraint was privacy: guests needed to RSVP from a public page, and their answers had to reach the guest records automatically without that private data ever being exposed publicly.",
    solution: "We treated our founders' wedding like any client engagement. Off-the-shelf wedding sites couldn't handle a bilingual, multi-event weekend with private guest data, so we custom built TheAlzas.com around the couple's unique needs, with a custom visual identity, typography, animations and a countdown, fully responsive across desktop and mobile. The entire site is available in English and Spanish, and dedicated pages cover the schedule, travel, event logistics, RSVP and beach club activities, with navigation and calls to action guiding guests through each step. Behind it, we built a custom RSVP workflow that captures attendance for each event of the weekend, along with the preferences and details needed for planning, in either language. Every submission syncs automatically into a live guest database that feeds a restricted administrative dashboard for the couple and their planning team: a single, real-time view of every guest, their RSVP status and their event attendance, with configurable fields and columns. The public form can write to the guest records; only authorized users can read them.",
    aiAgents: {
      heading: "AI-Powered Wedding Planning & Operations",
      intro: [
        "Beyond the guest-facing platform, we built custom AI agents to streamline the end-to-end wedding planning process, transforming a traditionally manual and time-intensive effort into a more automated, intelligent, and centralized operation.",
        "The AI agents supported several critical areas:"
      ],
      areas: [
        { name: "Project Management & Automation", detail: "Automated task reminders, milestone tracking, deadline management, and dynamic checklists that evolved alongside the wedding plans." },
        { name: "Budget & Financial Management", detail: "Reviewed vendor quotes, validated costs and calculations, compared pricing, identified potential savings, and tracked payment obligations to help keep the wedding within budget." },
        { name: "Vendor Management & Procurement", detail: "Streamlined vendor research, outreach, proposal comparisons, contract reviews, negotiations, and follow-up communications." },
        { name: "Guest Experience & Communications", detail: "Developed bilingual guest communications, event reminders, travel guidance, and logistical updates, ensuring consistent messaging throughout the wedding journey." },
        { name: "Operational & Logistics Planning", detail: "Supported event scheduling, inventory and shipment tracking, catering quantities, beverage planning, and last-minute operational adjustments." },
        { name: "Contextual Intelligence", detail: "Maintained a centralized knowledge base of preferences, decisions, requirements, and historical conversations, enabling more informed recommendations without repeatedly providing the same information." }
      ],
      outro: [
        "By embedding AI into the planning workflow, we significantly reduced administrative overhead, repetitive manual tasks, and the time required to coordinate a complex international destination wedding.",
        "This project demonstrates how custom AI agents can extend beyond traditional business applications to optimize complex, real-world operations, enabling individuals and teams to focus on strategic decisions and meaningful experiences rather than administrative execution."
      ]
    },
    results: [
      "One connected system for branding, bilingual communication, RSVPs, guest data and logistics",
      "RSVPs flow into the master guest list automatically, with no manual data entry",
      "A single source of truth for guest counts, catering, vendors and event planning",
      "Real-time visibility into attendance for every event across the wedding weekend",
      "Private guest information kept separate from the public site, with access limited to the couple and their wedding team",
      "A seamless experience for guests in English or Spanish, on any device"
    ],
    testimonial: null,
    technologies: ["Custom Web Design", "Bilingual Localization (EN/ES)", "Custom RSVP Workflow", "Live Data Sync", "Admin Dashboard", "Access Controls", "AI Agents"]
  },
  /*
  {
    id: 2,
    slug: "enterprise-customer-service-transformation",
    title: "Transforming Enterprise Customer Service with Unified Desktop",
    client: "Fortune 500 Financial Services Company",
    category: "Financial Services",
    excerpt: "Deployed a unified customer experience desktop that reduced IT costs by 25% while improving agent productivity by 30%.",
    image: "/services/saas.webp",
    date: "2024-09",
    readTime: "6 min read",
    tags: ["Contact Center", "Enterprise", "Productivity"],
    challenge: "A large financial services company was operating with fragmented customer service tools across multiple legacy systems. Agents needed to switch between 8+ different applications to handle a single customer inquiry, leading to long handle times, poor customer satisfaction, and high training costs.",
    solution: "We designed and deployed a unified customer experience desktop that integrated all essential tools into a single interface. The solution included custom widgets, automated data retrieval, and intelligent routing to streamline agent workflows.",
    results: [
      "20-40% productivity gains from unified workflow interface",
      "25% reduction in IT costs by consolidating systems",
      "Deployment completed in minutes instead of weeks",
      "2 days of training required (down from 2 weeks)"
    ],
    testimonial: null,
    technologies: ["Amazon Connect", "Custom UI Development", "API Integration", "React"]
  },
  */
]
;
