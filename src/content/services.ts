import type { Artwork } from "./images";

export const groups = [
  {
    name: "Find & assess",
    description: "Identify suitable properties and organise the checks that matter before you decide.",
  },
  {
    name: "Coordinate a transaction",
    description: "Bring the people, paperwork and open questions together for your next step.",
  },
  {
    name: "Build & improve",
    description: "Turn a site, a room or an existing roof into a clear project brief for a specialist.",
  },
];

interface Service {
  slug: string;
  name: string;
  group: number;
  delivery: "Direct advisory" | "Direct coordination" | "Specialist facilitation";
  image: Artwork;
  summary: string;
  scope: string;
  steps: [string, string][];
  bring: string[];
  article: string;
}

export const services: Service[] = [
  {
    slug: "property-advisory",
    name: "Property Advisory",
    group: 0,
    delivery: "Direct advisory",
    image: "advisory",
    summary:
      "Set a clear brief, identify suitable options and compare them against the way you plan to use the property.",
    scope:
      "ProperTsolutions helps you define priorities, compare places and plan visits. The final decision stays with you.",
    steps: [
      [
        "Set the brief",
        "Tell us who the property is for, where a normal day takes you and which compromises are off the table.",
      ],
      [
        "Identify options",
        "Use location, time frame and spending range to narrow the search to relevant types of property.",
      ],
      [
        "Compare visits",
        "Use the same questions at every site. Separate the things you observed from the details still to be confirmed.",
      ],
    ],
    bring: [
      "Preferred areas or regular journeys",
      "A working budget range",
      "Your two most important requirements",
    ],
    article: "second-site-visit",
  },
  {
    slug: "due-diligence",
    name: "Property Due Diligence",
    group: 0,
    delivery: "Specialist facilitation",
    image: "plans",
    summary:
      "Organise property information, surface discrepancies and route questions to the right professional for review.",
    scope:
      "We coordinate the review. Independent legal, survey and technical professionals carry out the checks in their respective fields. Our coordination does not certify a property.",
    steps: [
      [
        "Identify the property",
        "Match the location and property reference to the material you have been given. Mark missing or conflicting details.",
      ],
      [
        "Define the checks",
        "Agree which questions concern the site, the building or the records and who should examine each one.",
      ],
      [
        "Track open items",
        "Bring responses together, identify points that still need explanation and follow up with the professional who reviewed them.",
      ],
    ],
    bring: [
      "Property type and locality",
      "Current stage of the discussion",
      "Any differences you have noticed",
    ],
    article: "walking-an-open-plot",
  },
  {
    slug: "legal-opinion",
    name: "Legal Opinion Facilitation",
    group: 0,
    delivery: "Specialist facilitation",
    image: "workspace",
    summary:
      "Arrange a focused conversation with an independent legal professional about the property and the proposed transaction.",
    scope:
      "ProperTsolutions facilitates an introduction and coordinates the information request. Only the independent legal professional can advise you or issue a legal opinion.",
    steps: [
      [
        "Frame your questions",
        "List the points that concern you, such as ownership history, access or a proposed agreement.",
      ],
      [
        "Arrange the review",
        "Confirm scope, fees and a secure way to share records directly with the legal professional before proceeding.",
      ],
      [
        "Discuss the opinion",
        "Ask the professional to explain assumptions, outstanding records and the limits of the opinion in plain language.",
      ],
    ],
    bring: [
      "A general description of the property",
      "Your role in the transaction",
      "The question you need answered",
    ],
    article: "owner-visit-notes",
  },
  {
    slug: "home-loans-and-finance",
    name: "Home Loans & Finance",
    group: 1,
    delivery: "Specialist facilitation",
    image: "living",
    summary:
      "Prepare for a lender conversation and identify which financing questions need answers before you commit.",
    scope:
      "We help organise an introduction. Lenders determine eligibility, documentation, terms and approval. Discuss suitability with an independent financial professional.",
    steps: [
      [
        "Explain the purchase",
        "Outline the property type, stage of the purchase and when you expect to need a decision.",
      ],
      [
        "Meet the provider",
        "Discuss the application process with a lender. Use its verified channels to provide any personal financial records.",
      ],
      [
        "Clarify the proposal",
        "Request written terms and ask the lender about charges, timing and outstanding conditions before making a decision.",
      ],
    ],
    bring: ["Property category", "Purchase stage", "Questions for the lender, without bank details"],
    article: "second-site-visit",
  },
  {
    slug: "registration-assistance",
    name: "Registration Assistance",
    group: 1,
    delivery: "Direct coordination",
    image: "plans",
    summary:
      "Coordinate people, appointments and outstanding paperwork as a transaction approaches registration.",
    scope:
      "Our role is administrative coordination. The relevant professionals and registering authority determine the applicable requirements and complete official checks.",
    steps: [
      [
        "Establish the stage",
        "Identify the parties’ points of contact and which reviews remain open before an appointment can be arranged.",
      ],
      [
        "Organise the handover",
        "Keep a dated list of each item requested, who is responsible for it and whom to contact with questions.",
      ],
      [
        "Plan the appointment",
        "Coordinate timing, attendance and any follow-up the parties need to resolve with their advisers or the office.",
      ],
    ],
    bring: ["Locality and property type", "Your preferred time frame", "Any outstanding coordination issues"],
    article: "owner-visit-notes",
  },
  {
    slug: "builders-and-developers",
    name: "Builder & Developer Connections",
    group: 1,
    delivery: "Direct coordination",
    image: "apartments",
    summary: "Meet builders or developers whose work is relevant to your proposed home, site or development.",
    scope:
      "ProperTsolutions coordinates introductions and helps structure the discussion. Review credentials, commercial terms and contracts independently before appointing a provider.",
    steps: [
      [
        "Describe the opportunity",
        "Explain the location, scale and whether you are exploring an existing project or a new development.",
      ],
      [
        "Arrange introductions",
        "Identify who is best placed to discuss the site, programme and intended use.",
      ],
      [
        "Compare proposals",
        "Use a common brief to ask about past work, inclusions, exclusions and who will manage delivery.",
      ],
    ],
    bring: ["Locality and approximate size", "Intended use", "Stage of planning"],
    article: "walking-an-open-plot",
  },
  {
    slug: "construction-and-development",
    name: "Construction & Development",
    group: 2,
    delivery: "Specialist facilitation",
    image: "villa",
    summary: "Move from an idea for a site to a working brief for design, construction and project delivery.",
    scope:
      "We coordinate the initial discussion. Appointed architects, engineers, contractors and other specialists assess feasibility, prepare designs and deliver agreed work.",
    steps: [
      [
        "Walk the site",
        "Identify access, neighbouring structures, utilities and any constraints that warrant a specialist survey.",
      ],
      [
        "Write a room brief",
        "Describe the people, activities and future changes the building needs to accommodate.",
      ],
      [
        "Set the scope",
        "Compare proposed stages, responsibilities, assumptions and exclusions with the team you are considering.",
      ],
    ],
    bring: ["Approximate plot dimensions", "A list of spaces you need", "Preferred start window"],
    article: "walking-an-open-plot",
  },
  {
    slug: "interior-design",
    name: "Interior Design & Renovation",
    group: 2,
    delivery: "Specialist facilitation",
    image: "interiors",
    summary:
      "Give a design professional a clear account of what works, what needs changing and what you want to keep.",
    scope:
      "We facilitate the brief and introduction. Design, specifications, pricing and execution sit with the professionals you appoint.",
    steps: [
      [
        "Document everyday use",
        "Walk through the rooms and note moments of friction, from missing storage to a badly placed work surface.",
      ],
      [
        "Prioritise the work",
        "Separate repairs, layout changes and finishes. Decide what should stay in use during the work.",
      ],
      [
        "Brief a designer",
        "Discuss drawings, materials, sample approvals and site coordination before agreeing the scope.",
      ],
    ],
    bring: ["Rooms involved", "Things to retain or reuse", "The biggest day-to-day inconvenience"],
    article: "furniture-on-a-floor-plan",
  },
  {
    slug: "solar-solutions",
    name: "Solar Solutions",
    group: 2,
    delivery: "Specialist facilitation",
    image: "array",
    summary:
      "Bring the right site information to a rooftop solar assessment for a home, office or other building.",
    scope:
      "We facilitate a specialist discussion. Solar professionals assess site suitability, design, installation and performance assumptions. Energy output and savings are not guaranteed.",
    steps: [
      [
        "Describe the building",
        "Note the roof type, shared access, nearby obstructions and the times of day the property is usually occupied.",
      ],
      [
        "Arrange a site assessment",
        "Ask a qualified provider to review structure, shading, electrical requirements and maintenance access.",
      ],
      [
        "Read the proposal",
        "Request the assumptions behind the design alongside warranties, service responsibilities and exclusions.",
      ],
    ],
    bring: [
      "Building type and locality",
      "What you know about roof access",
      "An outline of typical electricity use",
    ],
    article: "a-rooftop-solar-brief",
  },
];

export const serviceUrl = (slug: string) => `/services/${slug}/`;
