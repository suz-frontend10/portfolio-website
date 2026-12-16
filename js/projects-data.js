/**
 * Portfolio Engineering Case Studies Data Repository
 * Contains structured technical architectural data, code snippets, and project details.
 */

window.projectsData = {
  "gencraft": {
    title: "GenCraft",
    subtitle: "Autonomous Multi-Agent Brand Operations & Creator Partnership System",
    category: "Multi-Agent AI Platform",
    timeline: "2026",
    role: "Full-Stack & Agentic Systems Engineer",
    tech: ["Next.js", "TypeScript", "React", "MongoDB", "Zod", "Groq API", "Gemini API"],
    image: "assets/images/project_gencraft.png",
    github: "https://github.com/suz-frontend10/contentcraft-agent",
    demo: "https://contentcraft-agent.vercel.app/",
    summary: "GenCraft is an autonomous multi-agent brand operations and creator campaign platform. Driven by a bounded tool-calling orchestrator supporting Groq (Llama 3.3 70B) and Google Gemini adapters, it converts high-level brand objectives into structured campaign briefs, deterministically evaluates creator compatibility and licensing constraints, optimizes budgets, and pauses behind SHA-256 human approval gates before publishing briefs or dispatching outreach.",
    problem: "Brand-creator partnership workflows routinely stall across manual creator discovery, ambiguous deliverable briefs, unverified audience claims, and risky AI automation where unconstrained LLMs can fabricate creator availability, miscalculate budgets, or send unauthorized commitments.",
    solution: "Built a structured agentic pipeline combining Zod-validated campaign requirement extraction, a multi-step tool registry, deterministic licensing and location compatibility gates, and an immutable approval gateway requiring SHA-256 payload hash verification prior to external execution.",
    architecture: {
      description: "GenCraft separates probabilistic planning (LLM tool selection) from deterministic commercial evaluation and human-in-the-loop publishing controls.",
      components: [
        {
          name: "Bounded Agent Orchestrator (orchestrator.ts)",
          role: "Manages up to 10 structured tool steps with per-call timeouts, execution timelines, and automatic deterministic fallback if live LLM adapters are unavailable."
        },
        {
          name: "Compatibility & Budget Optimizer (optimizer.ts)",
          role: "Applies hard commercial, language, location-alias, and licensing constraints so missing metadata never passes silently as confirmed compatibility."
        },
        {
          name: "Multi-Provider LLM Adapters",
          role: "Unified tool-declaration interface abstracting Groq API and Gemini API with Zod schema enforcement on structured inputs and tool outputs."
        },
        {
          name: "Human Approval & Security Gate (security.ts)",
          role: "Sanitizes untrusted creator bios against prompt injection and locks every publish/email proposal with a SHA-256 payloadHash verified at decision time."
        }
      ]
    },
    algorithms: {
      name: "Deterministic Creator Gate & Approval Integrity Guard",
      description: "Pairs strict licensing, availability, and regional-alias compatibility checks with cryptographic payload hashing to prevent stale or altered outreach approvals.",
      code: `// Hard compatibility gate: missing data never resolves as confirmed
function checkCreatorCompatibility(creator, requirements) {
  const reasons = [];
  let hasMissingData = false;

  if (creator.availability === false && creator.availableNow === false) {
    return {
      status: "INCOMPATIBLE",
      reasons: ["Creator is currently marked unavailable for collaborations."],
      hardViolation: "Unavailable"
    };
  }

  if (creator.availability === undefined && creator.availableNow === undefined) {
    hasMissingData = true;
    reasons.push("Creator availability is not explicitly declared.");
  }

  const loc = matchesLocation(creator.location, requirements.targetLocations);
  if (!loc.matched) {
    reasons.push("Target regional audience criteria not met.");
    return { status: "INCOMPATIBLE", reasons };
  }

  // Bind final outreach proposal to an immutable SHA-256 payload hash
  const payloadHash = computeApprovalPayloadHash({
    campaignId: requirements.campaignId,
    creatorId: creator.id,
    allocatedBudget: requirements.allocatedBudget
  });

  return {
    status: hasMissingData ? "REQUIRES_CONFIRMATION" : "COMPATIBLE",
    reasons,
    payloadHash
  };
}`
    },
    challenges: [
      {
        title: "Eliminating Silent Assumptions on Missing Creator Data",
        description: "Standard filter queries often treat undefined creator fields (such as licensing rights or immediate availability) as passing checks, leading to bad shortlist recommendations.",
        solution: "Engineered three-state compatibility classification (COMPATIBLE, REQUIRES_CONFIRMATION, INCOMPATIBLE) in optimizer.ts so incomplete records trigger explicit confirmation flags instead of false positives."
      },
      {
        title: "Protecting Agent State & External Actions",
        description: "Autonomous outreach agents risk prompt injection from untrusted creator descriptions or race conditions between draft generation and human sign-off.",
        solution: "Sanitized untrusted text prior to prompt assembly and introduced computeApprovalPayloadHash so approving or editing a proposal verifies exact byte-level parity before execution."
      }
    ],
    results: [
      "10-step bounded agentic workflow with deterministic fallback resilience.",
      "Zero unapproved external emails via mandatory SHA-256 human confirmation gates.",
      "End-to-end campaign brief generation, creator scoring, and budget allocation in MongoDB."
    ],
    future: [
      "Automated creator reply parsing and counter-offer re-optimization.",
      "Multi-campaign portfolio pacing analytics across regional cohorts.",
      "Real-time webhook synchronization with brand CRM pipelines."
    ],
    lessons: "Production AI agents succeed when LLM creativity is bounded by typed Zod contracts, explicit verification states, and tamper-evident human approval boundaries."
  },

  "creatorkit": {
    title: "CreatorKit",
    subtitle: "Autonomous Creator Brand-Deal Ops & Deterministic Pricing Engine",
    category: "AI Operations & FinTech Agent",
    timeline: "2026",
    role: "AI Systems & Full-Stack Developer",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "SQLite", "Google Gemini SDK", "Vitest"],
    image: "assets/images/project_creatorkit.png",
    github: "https://github.com/suz-frontend10/CreatorKit",
    demo: "https://creatorkit-hazel.vercel.app/",
    summary: "CreatorKit is an autonomous creator operations workspace designed to manage inbound sponsorship negotiations safely. Built on Next.js, TypeScript, Google Gemini SDK, and a dual PostgreSQL/SQLite persistence layer, it separates conversational drafting from deterministic integer minor-unit rate calculation, enforces deal state-machine invariants, and queues replies via an atomic approval outbox.",
    problem: "Creators handling high volumes of sponsorship emails often miscalculate multi-deliverable packages, exclusivity multipliers, or rush fees—and naive LLM auto-responders risk floating-point arithmetic errors, premature deal commitments, or leaking private minimum floor prices.",
    solution: "Decoupled the AI reasoning layer from financial math and security policy. Private floor rates are stripped from LLM system instructions, quotes are computed deterministically in integer minor units, and every commercial commitment or agreement stage transition is gated by Creator Approval.",
    architecture: {
      description: "CreatorKit enforces strict trust boundaries between Gemini tool-calling, deterministic commercial pricing, policy guards, and transactional database outbox state.",
      components: [
        {
          name: "Gemini Tool-Calling Agent (agent.ts & agentTools.ts)",
          role: "Classifies inbound message intents across 6 categories and orchestrates allowlisted read/quote tools without direct write authority to lock deals."
        },
        {
          name: "Deterministic Pricing Engine (pricing.ts)",
          role: "Parses deliverable codes, revision scopes, rush flags, and month multipliers using integer minor-unit math to eliminate floating-point drift."
        },
        {
          name: "Policy & Leak Prevention Layer (policy.ts)",
          role: "Detects prompt-injection patterns, screens generated replies for confidential pricing leaks, and validates allowed deal/delivery/payment transitions."
        },
        {
          name: "Transactional Outbox & Dual DB Driver (db.ts)",
          role: "Supports SQLite locally and PostgreSQL in production with atomic claimApprovalAndCreateOutbox transactions to prevent duplicate sends."
        }
      ]
    },
    algorithms: {
      name: "Stage Sanitization & Confidential Rate-Card Isolation",
      description: "Guarantees that the LLM never receives private floor rates and cannot unilaterally lock a sponsorship into an 'agreed' contract state.",
      code: `const AI_ALLOWED_STAGES = [
  "lead",
  "qualifying",
  "quoted",
  "negotiating",
  "declined"
];

// AI is never permitted to autonomously finalize a deal as "agreed"
function sanitizeAiStage(value, fallback) {
  if (value === "agreed") {
    return "negotiating";
  }
  if (AI_ALLOWED_STAGES.includes(value)) {
    return value;
  }
  return fallback === "agreed" ? "agreed" : "qualifying";
}

// Security policy: strip private floor prices before building AI prompt
function buildPublicRateSummary(profile, rateCard) {
  return rateCard
    .filter((item) => item.enabled)
    .map((item) => {
      const target = item.pricingType === "percent"
        ? item.targetPrice + "% of base"
        : profile.currency + " " + item.targetPrice.toLocaleString();
      return "- " + item.name + " (" + item.code + "): Target " + target;
    })
    .join("\\n");
}`
    },
    challenges: [
      {
        title: "Protecting Confidential Floor Prices from Prompt Injection",
        description: "Adversarial brand messages can attempt to trick a negotiation assistant into revealing a creator's minimum acceptable rate or internal negotiation strategy.",
        solution: "Omitted floorPrice fields completely from buildSystemInstruction() and added regex-based prompt-injection and private-leak detectors inside policy.ts before any draft reaches the outbox."
      },
      {
        title: "Preventing Race Conditions on Reply Approvals",
        description: "Double-clicks or concurrent approval actions on a queued brand quote could trigger duplicate outbound sponsorship emails.",
        solution: "Implemented atomic transactional outbox claiming (claimApprovalAndCreateOutbox) across both PostgreSQL and SQLite adapters, verified through automated Vitest test suites."
      }
    ],
    results: [
      "Deterministic minor-unit quote calculation verified by Vitest unit tests.",
      "Zero confidential floor price exposure to the Gemini runtime context.",
      "Seamless portability across local SQLite workflows and production PostgreSQL."
    ],
    future: [
      "Automated PDF invoice dispatch triggered by payment stage transitions.",
      "Brand history analytics scoring average negotiation turnaround time.",
      "Direct Gmail and Instagram Graph API inbox webhook ingestion."
    ],
    lessons: "Separating language generation from state transitions and financial arithmetic turns unpredictable AI drafts into auditable, dependable business software."
  },

  "learninloop": {
    title: "LearnInLoop",
    subtitle: "Full-Stack Academic Portal & AI Mock Interview Platform",
    category: "Full Stack & Applied AI",
    timeline: "2025 – 2026",
    role: "Lead Full-Stack Developer",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "MediaPipe", "Groq API"],
    image: "assets/images/project_learninloop.png",
    github: "https://github.com/kotadearsubrahmanyam/leaarning-management-system",
    demo: "https://learninloop.vercel.app/login",
    summary: "LearnInLoop is a full-stack Learning Management System and AI career readiness platform. It unifies role-based academic administration, policy-configurable CGPA/SGPA analytics, personalized learning paths, and real-time Groq-powered mock technical interviews augmented by client-side MediaPipe webcam focus telemetry.",
    problem: "Academic institutions rely on rigid portals that fail to model institutional supplementary backlog rules dynamically, while students preparing for placements lack integrated mock interviewers that measure both technical response quality and visual focus consistency.",
    solution: "Engineered a unified Next.js & Drizzle ORM PostgreSQL application featuring JWT-secured student/admin portals, multi-policy GPA calculation engines, and an interactive mock interview suite running MediaPipe computer vision directly in the browser alongside Groq LLM evaluation.",
    architecture: {
      description: "LearnInLoop pairs type-safe PostgreSQL persistence via Drizzle ORM with edge-executed browser vision and fast LLM rubric inference.",
      components: [
        {
          name: "Role-Based Next.js Portal",
          role: "JWT-authenticated student and administrator views backed by TanStack Query caching and Recharts semester visualizations."
        },
        {
          name: "Academic & Backlog GPA Engine (gpa.ts)",
          role: "Dynamically recalculates semester SGPAs and cumulative CGPAs across Policy A, Policy B, and Policy C institutional supplementary exam rules."
        },
        {
          name: "MediaPipe Webcam Telemetry",
          role: "Runs @mediapipe/tasks-vision directly in the client browser to track gaze and attention continuity without uploading raw video streams."
        },
        {
          name: "PostgreSQL + Drizzle ORM + Groq API",
          role: "Normalizes results, semester summaries, and learning paths in PostgreSQL while generating adaptive technical interview prompts and feedback via Groq."
        }
      ]
    },
    algorithms: {
      name: "Policy-Driven Supplementary Grade & GPA Recalculation",
      description: "Evaluates published course results under configurable institutional backlog rules (Policy A full grade, Policy B capped replacement, or Policy C original grade retention).",
      code: `function getGradePoints(grade) {
  const g = grade.toUpperCase().trim();
  if (g === "A+" || g === "O") return 10;
  if (g === "A") return 9;
  if (g === "B+") return 8;
  if (g === "B") return 7;
  if (g === "C") return 6;
  if (g === "D") return 5;
  return 0;
}

// Resolve grade points using active institutional BACKLOG_POLICY
function resolveResultPoints(result, activePolicy) {
  if (result.status === "FAIL") return 0;

  if (result.passType === "SUPPLEMENTARY") {
    if (activePolicy === "A") {
      return getGradePoints(result.grade);
    }
    if (activePolicy === "B") {
      return getGradePoints("D"); // Cap supplementary pass at D (5 pts)
    }
    if (activePolicy === "C") {
      return getGradePoints(result.originalGrade || "F");
    }
  }

  return getGradePoints(result.grade);
}`
    },
    challenges: [
      {
        title: "Configurable Institutional Backlog Policies",
        description: "Universities frequently switch grading semantics for supplementary retakes—varying between full grade credit, fixed capped passes, or original retention.",
        solution: "Abstracted BACKLOG_POLICY lookup via systemSettings in src/lib/gpa.ts so administrators can switch rules globally and batch-recalculate student CGPA summaries safely."
      },
      {
        title: "Low-Latency Interview Telemetry Without Heavy Bandwidth",
        description: "Streaming continuous webcam video feeds to servers during mock interviews introduces latency spikes and privacy overhead.",
        solution: "Executed @mediapipe/tasks-vision locally in the browser and sent lightweight structured focus metrics alongside concise interview transcripts to the Groq feedback route."
      }
    ],
    results: [
      "Automated batch CGPA/SGPA recalculation across department cohorts via secured admin endpoints.",
      "Real-time browser focus tracking with zero raw video transmission overhead.",
      "Production deployment hosted cleanly on Vercel with PostgreSQL & Drizzle ORM."
    ],
    future: [
      "Automated learning-path recommendations linked to weak course credit areas.",
      "Department-wide cohort readiness dashboards for placement cells.",
      "Interactive live coding sandboxes embedded into technical mock interviews."
    ],
    lessons: "Running vision telemetry on the client edge and keeping academic business logic centralized in strongly typed database services delivers both responsive UX and clean maintainability."
  }
};
