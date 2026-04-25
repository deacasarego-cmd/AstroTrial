// ─── INDUSTRY DATA FILE ───────────────────────────────────────────────────────
// To create a new vertical: duplicate this file, rename it (e.g. healthcare.ts),
// update every field below, and import it in pages/[industry].astro instead.

export const industry = {

  // ── Meta ──────────────────────────────────────────────────────────────────
  slug: "construction",
  metaTitle: "IT Services for Construction Firms | Managed IT & Field Tech Support",
  metaDescription:
    "Downtime on a job site costs thousands per hour. We keep your project management tools, field devices, and office systems running — so your crews stay productive and your margins stay intact.",

  // ── Nav ───────────────────────────────────────────────────────────────────
  logo: "BuildIT",          // Replace with <img> path if you have an asset
  navLinks: [
    { label: "Home",      href: "#"      },
    { label: "Services",  href: "#services"  },
    { label: "Case Study", href: "#case-study" },
    { label: "FAQ",        href: "#faq"        },
  ],
  navCTA: { label: "Book Free Assessment", href: "#cta" },

  // ── Hero ──────────────────────────────────────────────────────────────────
  heroEyebrow: "IT Services for Construction",
  heroHeadline: "Your job site runs on deadlines. Your IT should too.",
  heroSubhead:
    "Project delays caused by connectivity failures, unsupported field devices, or a ransomware hit don't just cost hours — they cost contracts. We provide managed IT built around the way construction firms actually operate: dispersed teams, mission-critical software, and zero tolerance for downtime.",
  heroCTA:     { label: "Book Free IT Assessment", href: "#cta" },
  heroSecondaryCTA: { label: "See the case study →", href: "#case-study" },

  // ── Trust numbers ─────────────────────────────────────────────────────────
  trustStats: [
    { value: "15+",  label: "Years in business" },
    { value: "200+", label: "Clients supported"  },
    { value: "5",    label: "Industries served"  },
    { value: "99.7%",label: "Uptime SLA"         },
  ],

  // ── Pain cards ────────────────────────────────────────────────────────────
  painCards: [
    {
      icon: "wifi-off",
      title: "Dead Connectivity on Active Sites",
      body:
        "Remote job sites, temporary site offices, and multi-location projects are notoriously hard to network reliably. When Procore or PlanGrid goes offline mid-pour, the whole crew waits — and the clock keeps ticking.",
    },
    {
      icon: "shield-alert",
      title: "Ransomware Targets GC Firms",
      body:
        "General contractors hold sensitive sub-contractor financials, bid data, and client contracts. Attackers know it. One successful phishing email can encrypt your entire project archive before Monday morning.",
    },
    {
      icon: "hard-drive",
      title: "Shadow IT Across Sub-Contractors",
      body:
        "Every sub brings their own devices, apps, and sharing habits. Without a managed access policy, your network is only as secure as the least careful sub on site — which is almost never very secure.",
    },
  ],

  // ── Compliance & tools ────────────────────────────────────────────────────
  complianceLabel: "Compliance & Integrations We Support",
  badges: [
    { name: "WorkSafe BC",    type: "compliance" },
    { name: "PIPEDA",         type: "compliance" },
    { name: "Procore",        type: "tool"       },
    { name: "Autodesk Build", type: "tool"       },
    { name: "Microsoft 365",  type: "tool"       },
  ],

  // ── Case study ────────────────────────────────────────────────────────────
  caseStudy: {
    eyebrow: "Case Study · General Contractor · Vancouver, BC",
    headline: "How a 120-person GC cut IT-related project delays by 73% in one quarter",
    body:
      "Meridian Construction was losing an average of 4.5 hours per week per site to connectivity failures and Procore sync issues across 6 active projects. After deploying our site-hardened network stack and 24/7 NOC monitoring, unplanned downtime dropped from 18 hrs/month to under 5 — with full Autodesk and Microsoft 365 integration in place within 30 days.",
    outcomes: [
      { metric: "73%",       label: "Reduction in IT-related delays" },
      { metric: "4.5 hrs",   label: "Saved per site per week"        },
      { metric: "30 days",   label: "Full integration delivery"      },
    ],
    logoText: "Meridian Construction",  // swap with <img> if available
  },

  // ── FAQ ───────────────────────────────────────────────────────────────────
  faqHeadline: "Common questions from construction firms",
  faqs: [
    {
      q: "Do you support field teams on remote job sites with limited connectivity?",
      a: "Yes. We deploy LTE/5G failover solutions and edge caching for your critical apps so Procore, Autodesk, and Microsoft 365 remain accessible even when the primary connection drops. We also stock ruggedized hardware suited for site office environments.",
    },
    {
      q: "Can you integrate with Procore and Autodesk Build without disrupting active projects?",
      a: "Absolutely. Our onboarding process is designed around zero-disruption deployment. We stage integrations during off-hours and run parallel testing before any cutover, so your project data and workflows are never at risk mid-engagement.",
    },
    {
      q: "How do you handle security when multiple sub-contractors are on our network?",
      a: "We implement network segmentation so sub-contractors operate on isolated VLANs with no lateral access to your core systems. Combined with device health checks at the edge and a zero-trust access policy for your team, your exposure drops dramatically.",
    },
    {
      q: "What does your response time look like for a P1 outage on an active site?",
      a: "Our SLA guarantees a 15-minute acknowledgment and a 2-hour resolution path for P1 incidents. For sites in our managed network program, our NOC is monitoring 24/7 and often detects and resolves issues before your team notices anything is wrong.",
    },
    {
      q: "We're a mid-size GC — are your services priced for firms that aren't enterprise?",
      a: "Most of our construction clients are 50–300 person firms. We price per-seat with no hidden minimums, and our assessment is always free. We'll tell you honestly if the engagement doesn't make financial sense for your size.",
    },
  ],

  // ── Final CTA ─────────────────────────────────────────────────────────────
  ctaHeadline: "Ready to stop losing hours to IT problems?",
  ctaSubhead:
    "Book a free 30-minute IT assessment. We'll map your current setup, identify your top 3 risk areas, and give you a plain-English remediation roadmap — no sales pressure.",
  ctaPrimary:   { label: "Book Free IT Assessment", href: "#contact" },
  ctaSecondary: { label: "Download our Construction IT checklist →", href: "#" },
};