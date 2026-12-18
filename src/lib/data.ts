export const profile = {
  name: "Louis Vera",
  roles: [
    "Full Stack Engineer",
    "Java / Spring Boot Developer",
    "React / Next.js Developer",
  ],
  bio: "I build backend systems and the interfaces on top of them: REST APIs, batch pipelines, and schema-driven UIs that process millions of records a year. My work has centered on IRS modernization, where I've owned architecture decisions on production systems handling zero-downtime migrations and legacy replacement, delivered in fast-paced, high-velocity Agile environments inside federal systems.",
  status: "IRS modernization specialist — Java/Spring Boot & React",
  email: "louisvera01@gmail.com",
  linkedin: "https://linkedin.com/in/louis-vera",
  resumeUrl: "/veraLouisResume.pdf",
  location: "Remote",
};

export const stats = [
  { value: 500, suffix: "+", label: "changes shipped in <6 months" },
  { value: 30, suffix: "×", label: "performance improvement led" },
  { value: 120, suffix: "+", label: "engineers using tools I built" },
  { value: 6, suffix: "", label: "services owned end-to-end" },
];

export const credentials = {
  clearance: "Active Public Trust (MBI), Dept. of Treasury, favorably adjudicated through Mar 2031",
  certifications: [
    "NVIDIA AI Technical Curriculum (2025)",
    "Deloitte GPS Generative AI Fundamentalist",
    "Deloitte Cloud Foundational Developer",
    "Docker Foundations Professional Certificate",
    "MongoDB Public Sector SI Associate",
  ],
};

export const testimonials = [
  {
    quote:
      "I had the pleasure of working with Louis on our team. He demonstrated strong proficiency in Java and React, contributing effectively to both backend and frontend development. Louis is a quick learner — his diligent work ethic and consistent attention to detail made him a reliable and valuable team member. I am confident he will make meaningful contributions in any future role.",
    author: "Dosu Mahat",
    role: "Independent Senior Consultant, ex-Java Architect at Oracle · 25+ years in software engineering — directly managed Louis on the ERS/ERA team",
  },
  {
    quote:
      "The thing that stood out most: Louis never cared whose name was on the ticket. If something was blocked or someone was stuck, he'd jump in and help, no fuss, no keeping score. He's also just very good at what he does — solid developer, clear communicator, and he thinks about impact rather than just closing tasks. He asks the right questions early and saves everyone headaches later.",
    author: "Homayoon Behroozian",
    role: "Java Developer, IRS — worked with Louis on IRPS",
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["Java", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Frameworks",
    items: [
      "Spring Boot",
      "Spring Batch",
      "React 19",
      "Next.js 15",
      "JUnit 5",
      "Mockito",
      "Spring AI",
      "OAuth",
      "Tailwind CSS",
    ],
  },
  {
    category: "Databases",
    items: ["Oracle", "PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS (incl. GovCloud)",
      "Apache Kafka",
      "Kubernetes (OpenShift)",
      "Docker",
      "GitHub Actions",
      "Jenkins",
      "Maven",
      "Postman",
    ],
  },
  {
    category: "AI / ML",
    items: [
      "Claude Code",
      "OpenAI APIs",
      "LLM Integration",
      "Model Context Protocol",
      "PEFT Fine-tuning",
      "GitHub Copilot",
    ],
  },
];

export type ExperienceEntry = {
  id: string;
  role: string;
  org: string;
  context: string;
  program?: { amount: string; note: string };
  dates: string;
  location: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Full Stack Developer",
    id: "anika",
    org: "Anika Systems",
    context: "IRS Computer-Assisted Publishing System (CAPS)",
    program: {
      amount: "$18.2M",
      note: "IRS task order (2032H524F00375, 2024–2027) for Robotic Process Automation platform support, awarded to Anika Systems under its IRS RPA engineering BPA.",
    },
    dates: "Nov 2026 — Present",
    location: "Remote",
    bullets: [
      "Rebuilt core modules of CAPS, the IRS platform managing forms, publications, and order fulfillment for TFOP, VITA, and TCE partners nationwide, replacing unsupported legacy components with a unified Spring Boot 3 / React 19 stack deployed as a single JAR.",
      "Scoped, designed, and shipped a full-stack mass-email feature (Spring Boot, React 19 / RTK Query) end to end on top of an existing scheduling engine, adding template editing, scheduling, and delivery tracking for 6,000+ partner accounts through three new role-secured endpoints, with zero database changes.",
    ],
  },
  {
    role: "Java Developer",
    id: "ctec",
    org: "Cybermedia Technologies (CTEC)",
    context: "Enterprise intake platform for large-scale document processing",
    program: {
      amount: "$110M",
      note: "CTEC's single-award IRS Information Returns Program Development BPA (2022–2027) — feeds the As-Received datastore that processes scanned W-2s and 1099s for millions of taxpayers.",
    },
    dates: "Aug 2026 — Nov 2026",
    location: "Remote",
    bullets: [
      "Built Java Spring Boot microservices for an enterprise, API-driven intake platform that lets consumer applications securely store, retrieve, update, and search submitted files and metadata at scale, for millions of records annually.",
      "Worked across a cloud-native stack (AWS, S3, OpenSearch, OpenShift) with RESTful and multipart APIs, deployed via GitHub Actions CI/CD.",
      "Handled change-stream monitoring, batch reindexing, and queue-driven data consolidation to keep search indices current under high write volume.",
    ],
  },
  {
    role: "Full Stack Engineer",
    id: "s2",
    org: "S2 Technovations",
    context: "Error resolution platform for high-volume form validation",
    program: {
      amount: "$3.8M",
      note: "IRS OCIO sole-source contract (Award 205AE926P00004) to modernize the Error Resolution System (ERS) off its legacy Unisys mainframe — ERA is the required 1:1 functional replacement, matching existing business logic exactly rather than redesigning it.",
    },
    dates: "Nov 2025 — Aug 2026",
    location: "Remote",
    bullets: [
      "Owned microservices architecture decisions independently, including service boundaries and message contracts for upstream GMF MOD integration — when ticket requirements left gaps, resolved them by going directly to the source (Functional Specification Packages and the Internal Revenue Manual) rather than waiting on clarification.",
      "Architected and built Spring Boot microservices to accept and validate 20+ form types with complex, form-specific rules logic, supporting millions of submissions annually.",
      "Engineered a version-aware payload conversion layer using polymorphic deserialization and a Spring factory pattern with automatic bean detection — full backward/forward compatibility with zero-downtime migration of existing records.",
      "Built a JSON schema-driven multi-form rendering system in React 19 / Next.js 15 with dynamic field visibility, conditional logic, role-based access control, and real-time validation — new form types ship as configuration, not code.",
      "Integrated AI/LLM workflows into the error-resolution pipeline to improve automated detection accuracy and processing efficiency at scale.",
      "Implemented a scheduled Spring Batch step that automatically promotes stalled records past a 24-hour SLA window to approved status — eliminating manual examiner intervention for that case.",
      "Traced a silent Kafka message-drop issue the upstream producing team couldn't reproduce, using offset-level topic analysis and a JUnit test that reproduced the failure to force a concrete cross-team fix.",
      "Served as a go-to technical resource for QA testers across ERA, answering system-behavior questions directly during test cycles to unblock test case design and triage.",
      "Delivered demos and code walkthroughs for business stakeholders and legacy-system staff — covering both UI wireframes and backend architecture — translating how the modernized application worked end-to-end for an audience still oriented around the old mainframe system.",
      "Owned end-to-end delivery across six services, shipping 500+ changes in under 6 months in a high-velocity Agile environment.",
    ],
  },
  {
    role: "Software Developer",
    id: "deloitte",
    org: "Deloitte",
    context: "Legacy mainframe-to-Java modernization, plus a tooling initiative",
    program: {
      amount: "$4.8B",
      note: "IRS's Inflation Reduction Act modernization program — this role sat inside its Business Master File workstream.",
    },
    dates: "Jul 2024 — Oct 2025",
    location: "Mechanicsburg, PA (Hybrid)",
    bullets: [
      "Backend Java developer on a 27-member team modernizing a monolithic legacy system into Java, one of the firm's two largest active modernization programs.",
      "Led technical-assistance sessions for sponsored Java/Spring Boot trainings and served as an onboarding buddy, mentoring new team members through backend and full-stack fundamentals.",
      "Used PI planning and sprint cadences to help drive projects from initiation to delivery — coordinating tasks, prioritizing work, and engaging clients to keep complex efforts on schedule.",
      "Co-led a 6-person side initiative converting 50+ legacy VBA tools into Java and modern web apps, achieving a 30× performance improvement and shipping to 120+ engineers via GitHub — earned an Exceptional performance review for the combined impact.",
    ],
  },
];

export type ShippedEntry = {
  id: string;
  replaced?: { before: string; after: string };
  title: string;
  tagline: string;
  metric: string;
  tech: string[];
  bullets: string[];
};

export const shipped: ShippedEntry[] = [
  {
    id: "harvest",
    title: "Legacy Tooling Modernization (HARVEST)",
    replaced: {
      before: "50+ VBA modules",
      after: "Java, converted one module at a time against tests of the old behavior",
    },
    tagline: "30× performance gain on a critical internal tool",
    metric: "30× faster, 10% fewer defects",
    tech: ["Java", "Spring", "VBA → Java Migration", "JUnit"],
    bullets: [
      "Wrote JUnit characterization tests against the existing VBA behavior before converting a line of code — then converted 50+ modules against that suite, one at a time, with 100% functional parity and zero regressions.",
      "Added CI validation on top of the rebuilt tool, cutting defects by 10% and unlocking a 30× speedup for 120+ daily users.",
    ],
  },
  {
    id: "erinv",
    title: "ERINV Legacy Modernization",
    replaced: {
      before: "A legacy IDRS command code",
      after: "A Spring Boot API with an accessible React search screen",
    },
    tagline: "A legacy IDRS command code rebuilt as a compliant, accessible full-stack feature",
    metric: "Exact + wildcard lookup, zero PII in request URLs, 508-compliant UI",
    tech: ["Java", "Spring Boot", "Oracle", "REST", "React"],
    bullets: [
      "Replicated the exact and wildcard DLN/TIN lookup behavior of a legacy IDRS command code against the ERS Control File, building the full controller/service/repository stack and testing it end-to-end.",
      "Used POST instead of GET, with EAG/PING authentication, to keep taxpayer identifiers out of request URLs — meeting FISMA requirements instead of the simpler query-param approach.",
      "Built the examiner-facing search UI (IMF/BMF, service center, DLN/TIN) in React with ARIA annotations for 508 accessibility compliance.",
    ],
  },
  {
    id: "payloads",
    title: "Version-Aware Payload Conversion Layer",
    replaced: {
      before: "Records stored in legacy payload versions",
      after: "One service that reads old and new versions side by side",
    },
    tagline: "Zero-downtime compatibility across legacy and new record formats",
    metric: "Zero-downtime migration, full backward compatibility",
    tech: ["Java", "Spring Boot", "Polymorphic Deserialization"],
    bullets: [
      "Polymorphic deserialization plus a Spring factory pattern with automatic bean detection to handle legacy and new payload versions side-by-side.",
      "Let the system evolve its data model without breaking existing consumers or requiring a cutover window.",
    ],
  },
  {
    id: "forms",
    title: "Schema-Driven Multi-Form Rendering Engine",
    replaced: {
      before: "A hard-coded screen for every form, which stopped scaling after a handful",
      after: "One engine that builds each form from a JSON schema",
    },
    tagline: "React 19 / Next.js 15 form platform for high-volume processing",
    metric: "20+ form types, config-only onboarding",
    tech: ["React 19", "Next.js 15", "TypeScript", "JSON Schema"],
    bullets: [
      "Dynamic field visibility, conditional logic, and real-time validation driven entirely by schema — new form types ship as configuration, not code.",
      "Replaced a hard-coded per-form UI approach that didn't scale past a handful of form types.",
    ],
  },
  {
    id: "reports",
    title: "Examiner Reports Suite",
    tagline: "Five report types built end-to-end, from stored procedure to UI",
    metric: "5 report types, used daily by tax examiners",
    tech: ["Java", "Spring Boot", "Oracle (Stored Procs)", "React"],
    bullets: [
      "Built the Interest Jeopardy Report, Interest Jeopardy Report Summary, 1340, 1340_NEW, and 1341 reports end-to-end — stored procedures, row mappers, and a full controller/service/repository stack feeding a dedicated query POJO.",
      "Surfaced IMF/BMF status, service center, balance due/overpayment amounts, and days overdue in ERA's Reports tab, used daily by tax examiners for case review.",
    ],
  },
];
