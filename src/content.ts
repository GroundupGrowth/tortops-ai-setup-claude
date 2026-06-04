// All landing-page copy lives here so the page stays a thin rendering layer.
// Edit marketing text in one place; App.tsx renders over it.

export type IconKey =
  | "clock"
  | "trending-down"
  | "folders"
  | "megaphone"
  | "scale"
  | "repeat"
  | "inbox"
  | "send"
  | "brain"
  | "sparkles"
  | "workflow"
  | "shield";

export const BRAND = {
  name: "TortOps AI Setup",
  shortName: "TortOps",
  tagline: "Done-for-you AI operations for tort & personal-injury firms",
  ctaPrimary: "Book a 20-min fit call",
  ctaSecondary: "See what's included",
  // Display-only placeholder — wire to a real number/scheduler before launch.
  phoneDisplay: "(555) 209-4180",
  phoneHref: "tel:+15552094180",
  bookingNote:
    "No pitch, no obligation. We map your intake-to-signed-case flow and tell you straight if this is a fit.",
};

export const HERO = {
  eyebrow: "AI operations for tort & personal-injury firms",
  // Headline rendered in three parts so the middle phrase can be emphasized.
  headlineLead: "Run your whole practice on ",
  headlineHighlight: "one AI operating system",
  headlineTail: " — not ten disconnected tools.",
  subhead:
    "Tort firms lose signed cases to slow intake, dropped follow-ups, and context buried across email, Drive, and someone's head. We install a single, approval-based system that runs intake, referral follow-up, marketing, and case context — built to keep working long after we hand it over.",
  chips: [
    "Faster intake response",
    "No more missed follow-ups",
    "One durable case brain",
    "You approve every action",
  ],
  microProof:
    "Built on Hermes for execution and an Obsidian knowledge base as your durable business brain.",
  reassurance:
    "20-minute call. No obligation. Walk away with a clear read on your biggest bottleneck — whether you hire us or not.",
};

export const TRUST = {
  lead: "One operating system instead of ten tabs",
  points: [
    "Approval-based by design",
    "You own the system & the data",
    "Built to run without the owner in the room",
  ],
};

export const PAINS = {
  eyebrow: "The bottleneck",
  heading: "If you run a tort practice, you already feel it",
  sub: "Every one of these quietly costs you signed cases — and most of them trace back to the same missing system.",
  items: [
    {
      icon: "clock" as IconKey,
      title: "Intake chaos",
      body: "A potential client calls or fills a form and waits. By the time anyone follows up, they've already signed with the firm that answered first.",
    },
    {
      icon: "trending-down" as IconKey,
      title: "Missed follow-ups",
      body: "Referrals, leads, and warm prospects fall through the cracks because follow-up depends on someone remembering to do it.",
    },
    {
      icon: "folders" as IconKey,
      title: "Scattered case context",
      body: "Case facts, intake notes, and documents live across email, Google Drive, texts, and PDFs. Nobody has the full picture in one place.",
    },
    {
      icon: "megaphone" as IconKey,
      title: "Inconsistent marketing",
      body: "Intake forms, follow-up scripts, referral asks, and content go out in whatever tone whoever wrote them felt like that day.",
    },
    {
      icon: "scale" as IconKey,
      title: "The owner is the bottleneck",
      body: "Every decision, every quality check, every 'how do we usually do this' routes back through you. The practice can't move faster than you can.",
    },
    {
      icon: "repeat" as IconKey,
      title: "Nothing is repeatable",
      body: "The same work gets re-figured-out every time because the process lives in habits and inboxes, not in a system anyone can run.",
    },
  ],
};

export const OUTCOME = {
  eyebrow: "After the setup",
  heading: "What operational clarity actually looks like",
  sub: "The goal isn't 'more AI.' It's a practice that responds fast, follows up every time, and runs the same way whether or not you're in the room.",
  before: [
    "Leads wait hours (or days) for a first response",
    "Follow-up depends on memory and free time",
    "Case context is spread across five tools",
    "Marketing and intake copy is inconsistent",
    "Only you know 'how we do it here'",
  ],
  after: [
    "New leads get a fast, consistent first touch",
    "Every follow-up is tracked and prompted — nothing drops",
    "One organized case brain everyone can search",
    "On-brand intake, follow-up, and referral assets on demand",
    "Repeatable workflows your team can actually run",
  ],
};

export type Include = {
  number: string;
  icon: IconKey;
  title: string;
  body: string;
  tag: string;
};

export const INCLUDES = {
  eyebrow: "What's included",
  heading: "Four jobs, one system — built and handed over working",
  sub: "A practical, done-for-you build — not a course, not a pile of prompts. We install it, wire it to your tools, and hand it over running.",
  items: [
    {
      number: "01",
      icon: "inbox" as IconKey,
      title: "Intake & first-response system",
      body: "A structured intake workflow that captures the right facts, organizes them instantly, and drafts a fast, consistent first response for your approval — so hot leads don't go cold.",
      tag: "Intake",
    },
    {
      number: "02",
      icon: "send" as IconKey,
      title: "Referral & follow-up engine",
      body: "Tracked follow-up sequences for referrals, prospects, and pending cases. The system surfaces who needs a touch and drafts it — you approve, and it goes out.",
      tag: "Follow-up",
    },
    {
      number: "03",
      icon: "brain" as IconKey,
      title: "Case context & document brain",
      body: "Your durable knowledge base in Obsidian: intake notes, case context, SOPs, and documents organized in one searchable place instead of scattered across Drive and email.",
      tag: "Context",
    },
    {
      number: "04",
      icon: "megaphone" as IconKey,
      title: "Marketing asset system",
      body: "On-brand templates and a repeatable way to produce intake copy, follow-up scripts, referral asks, and content — consistent in tone, fast to generate.",
      tag: "Marketing",
    },
    {
      number: "05",
      icon: "workflow" as IconKey,
      title: "Repeatable workflows & SOPs",
      body: "Your common operations turned into named, runnable playbooks, so the same work happens the same way every time — without routing through you.",
      tag: "Workflows",
    },
    {
      number: "06",
      icon: "shield" as IconKey,
      title: "Approval-based AI controls",
      body: "A safer setup by design: the system drafts and proposes, you approve before anything goes out. Sensitive data stays scoped, with clear boundaries on what AI can touch.",
      tag: "Safety",
    },
  ] satisfies Include[],
};

export type Pillar = {
  eyebrow: string;
  name: string;
  lead: string;
  body: string;
  points: string[];
  imageLabel: string;
};

export const MECHANISM = {
  eyebrow: "How it works",
  heading: "An execution layer and a durable brain",
  sub: "The reason this sticks is the architecture. Two parts, one system — one takes action, the other remembers everything.",
  pillars: [
    {
      eyebrow: "Execution layer",
      name: "Hermes",
      lead: "The operator that actually does the work.",
      body: "An AI operator that takes action across your tools: drafting intake responses, prompting follow-ups, generating marketing assets, and running your workflows on command. Reachable from your desktop or phone for quick approvals.",
      points: [
        "Takes action, not just advice",
        "Runs your named workflows on command",
        "Mobile approvals on the go",
      ],
      imageLabel:
        "Hermes execution layer — replace with a screen/scene of an approval queue: drafted intake reply awaiting a one-tap approve.",
    },
    {
      eyebrow: "Durable business brain",
      name: "Obsidian knowledge base",
      lead: "The memory the practice keeps forever.",
      body: "A private, durable knowledge base that holds your case context, SOPs, templates, and decisions. The longer you use it, the smarter and more valuable the system gets — and you own it.",
      points: [
        "One searchable source of truth",
        "You own and keep the data",
        "Compounds in value over time",
      ],
      imageLabel:
        "Obsidian knowledge base — replace with a scene of linked case notes, SOPs, and templates in one organized vault.",
    },
  ] satisfies Pillar[],
};

export const PROCESS = {
  eyebrow: "The process",
  heading: "A simple path to a working system",
  sub: "We diagnose your real bottleneck first — then build the smallest system that removes it. No bloated six-month engagement.",
  steps: [
    {
      n: "01",
      title: "Diagnose the bottleneck",
      body: "A short discovery session to map your intake-to-signed-case flow and find the one constraint costing you the most cases right now.",
    },
    {
      n: "02",
      title: "Design the system",
      body: "We design your intake, follow-up, context, and marketing workflows around how your practice actually works — and confirm scope before building.",
    },
    {
      n: "03",
      title: "Build & wire it up",
      body: "We install Hermes + Obsidian, build your workflows and templates, and connect the tools you already use. You see it working, not just described.",
    },
    {
      n: "04",
      title: "Handover & enablement",
      body: "We train your team, document the SOPs inside the system itself, and leave you with something repeatable — plus an optional support window.",
    },
  ],
};

export const PROOF = {
  eyebrow: "The operating model",
  heading: "Built on a proven operating model",
  sub: "Credibility placeholders below — swap in your real firm logos, outcomes, and quotes before launch.",
  // Stats describe the operating model, not fabricated client metrics.
  stats: [
    { value: "1", label: "Operating System" },
    { value: "4", label: "Core Workflows" },
    { value: "100%", label: "Approval-Based" },
    { value: "You", label: "Own The System" },
  ],
  testimonials: [
    {
      quote:
        "Our intake response time went from next-day to same-hour, and nothing slips through follow-up anymore.",
      name: "Managing Partner",
      role: "Personal-injury firm (placeholder)",
      initials: "MP",
    },
    {
      quote:
        "For the first time the whole team works from one source of truth instead of chasing context across five tools.",
      name: "Operations Lead",
      role: "Tort practice (placeholder)",
      initials: "OL",
    },
    {
      quote:
        "It feels like we added an operations hire who never forgets a follow-up — and I approve everything.",
      name: "Founding Attorney",
      role: "Solo / small firm (placeholder)",
      initials: "FA",
    },
  ],
  testimonialNote:
    "Quotes are placeholders until real, written-permission client reviews are added before launch.",
};

export type Tier = {
  name: string;
  best: string;
  price: string;
  blurb: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export const PACKAGES = {
  eyebrow: "Engagement options",
  heading: "Start where your bottleneck is",
  sub: "Every option is a fixed-scope build with a working handover — not an open-ended retainer.",
  tiers: [
    {
      name: "Intake Sprint",
      best: "Best if leads are going cold",
      price: "Fixed-scope",
      blurb:
        "Fix the single most expensive leak: slow first response and dropped follow-up.",
      features: [
        "Intake & first-response workflow",
        "Referral / lead follow-up engine",
        "Core Obsidian case-context structure",
        "Team walkthrough + SOP docs",
      ],
      cta: "Start with intake",
      featured: false,
    },
    {
      name: "Practice Operating System",
      best: "Most popular",
      price: "Fixed-scope",
      blurb:
        "The full done-for-you setup: intake, follow-up, context, marketing, and workflows in one system.",
      features: [
        "Everything in Intake Sprint",
        "Marketing asset system & templates",
        "Repeatable workflows & named playbooks",
        "Approval-based AI controls & guardrails",
        "Full team enablement + 30-day support window",
      ],
      cta: "Build the full system",
      featured: true,
    },
    {
      name: "Operating Partner",
      best: "Best for multi-attorney firms",
      price: "Custom",
      blurb:
        "Ongoing build-and-optimize partnership for firms scaling intake volume and case load.",
      features: [
        "Everything in Practice Operating System",
        "Custom workflows for your case types",
        "Ongoing optimization & new playbooks",
        "Priority support & quarterly reviews",
      ],
      cta: "Talk about a partnership",
      featured: false,
    },
  ] satisfies Tier[],
  footnote:
    "Pricing shown as scope, not a public number — the final quote follows the fit call once we've seen your actual flow.",
};

export const FAQ = {
  eyebrow: "Questions",
  heading: "What tort practices ask first",
  items: [
    {
      q: "Is this legal advice or case-management software?",
      a: "Neither. This is operations, marketing, and admin support — intake, follow-up, organization, and repeatable workflows. It does not provide legal advice, practice law, or replace your case-management or matter-management system. It sits alongside the tools you already use.",
    },
    {
      q: "Is our client data safe with an AI system?",
      a: "The setup is approval-based by design: the system drafts and proposes, and a human approves before anything goes to a client. We scope what the AI can access, keep sensitive data on a need-to-know basis, and set clear boundaries. You stay in control of every outward action.",
    },
    {
      q: "Do we need to be technical to run this?",
      a: "No. The whole point is that it's done-for-you and handed over working. We document the workflows inside the system itself and train your team to run them. If you can use email and a shared folder, you can run this.",
    },
    {
      q: "Will this replace our staff?",
      a: "No — it removes the busywork that buries them. Your team stops re-figuring-out the same tasks and chasing scattered context, and spends their time on clients and cases. Think of it as an operations layer, not a headcount cut.",
    },
    {
      q: "What tools do we need?",
      a: "Most firms already have what's needed: email, a documents/Drive setup, and your existing intake channels. We install Hermes as the execution layer and Obsidian as the durable knowledge base, then wire them to what you use.",
    },
    {
      q: "How long until it's working?",
      a: "We diagnose the bottleneck first and build the smallest system that removes it, so an Intake Sprint moves quickly. The full Practice Operating System is a fixed-scope build — you'll see it working, not just described, before handover. The exact timeline is confirmed on the fit call.",
    },
    {
      q: "What if we already use a CRM or case-management tool?",
      a: "Great — we work with it. This system organizes context and runs workflows around your existing tools rather than replacing them. We connect to what you already pay for.",
    },
  ],
};

export const FINAL_CTA = {
  heading: "Stop losing cases to slow follow-up and scattered context.",
  sub: "Book a 20-minute fit call. We'll map your intake-to-signed-case flow and tell you — honestly — whether a TortOps setup is worth it for your practice.",
  cta: "Book a 20-min fit call",
  reassurance: "Fixed scope. Working handover. You own the system.",
};

export const FOOTER = {
  blurb:
    "Done-for-you AI operations for tort and personal-injury firms who want a system that runs the practice — not another tool to babysit.",
  services: [
    "Intake & First Response",
    "Referral Follow-Up",
    "Case Context Brain",
    "Marketing Assets",
  ],
  useful: [
    { label: "What's included", href: "#includes" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ],
  // PLACEHOLDER — replace with real office / contact details before launch.
  address: "Remote-first · United States",
  emailDisplay: "hello@tortops.example",
  emailHref: "mailto:hello@tortops.example",
};

export const NAV_LINKS = [
  { href: "#bottleneck", label: "The Problem" },
  { href: "#includes", label: "What's Included" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
];

export const DISCLAIMER =
  "TortOps AI Setup provides operations, marketing, and administrative support services. It does not provide legal advice, does not create an attorney–client relationship, and is not a substitute for professional legal judgment, case-management software, or compliance review. Firms remain responsible for their own ethical, advertising, and confidentiality obligations.";
