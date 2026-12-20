import type { Artwork } from "./images";

interface Category {
  slug: string;
  name: string;
  image: Artwork;
  detail: Artwork;
  examples: string;
  summary: string;
  checks: [string, string][];
  note: string;
  services: string[];
  article: string;
}

export const categories: Category[] = [
  {
    slug: "residential",
    name: "Residential",
    image: "apartments",
    detail: "living",
    examples: "Apartments, villas and independent homes",
    summary:
      "The right home fits an ordinary Tuesday. Start with the journey to work, the school run and the rooms where you spend the most time.",
    checks: [
      [
        "Life outside the gate",
        "Trace the actual routes to work, school and the places you visit every week. Try one of those journeys at the hour you usually leave.",
      ],
      [
        "Space you can use",
        "Take the dimensions of a bed, a dining table and a wardrobe on your visit. Check the remaining room for doors to swing and people to pass.",
      ],
      [
        "The day-to-day costs",
        "Ask what maintenance covers, how parking is allocated and which charges sit outside the quoted amount. Keep recurring and one-time costs separate.",
      ],
    ],
    note: "Return in the evening. Lift queues, traffic noise and the walk from the car park can change how a home feels.",
    services: ["property-advisory", "home-loans-and-finance", "interior-design"],
    article: "second-site-visit",
  },
  {
    slug: "commercial",
    name: "Commercial",
    image: "office",
    detail: "retail",
    examples: "Offices, retail spaces and commercial buildings",
    summary:
      "A shop needs a visible approach. An office may need a quiet floor, reliable lifts and room to grow. Let the way your business works guide the search.",
    checks: [
      [
        "The last hundred metres",
        "Walk from the nearest drop-off point to the door. Check visibility, steps, visitor parking, loading access and the route a first-time customer takes.",
      ],
      [
        "The working floor",
        "Compare the areas you can furnish with your proposed desk or display layout. Mark columns, shafts, common corridors and service entrances.",
      ],
      [
        "The operating brief",
        "List power, cooling, fit-out and access requirements. Ask the building manager to confirm available capacity and hours, and a specialist to review suitability.",
      ],
    ],
    note: "Visit once during your busiest trading hour. Count how many people pass the actual frontage and note where they stop.",
    services: ["property-advisory", "due-diligence", "interior-design"],
    article: "from-pavement-to-shopfront",
  },
  {
    slug: "open-plots",
    name: "Open Plots",
    image: "plots",
    detail: "parcel",
    examples: "Individual sites and plots within layouts",
    summary:
      "Look beyond the boundary line. The road, the slope and the way neighbouring sites meet yours all shape what can be built here.",
    checks: [
      [
        "Find the exact parcel",
        "Record the plot reference and the version of the layout you were shown. Ask a survey professional to reconcile the drawing, dimensions and ground markers.",
      ],
      [
        "Follow the approach",
        "Note the roads used to reach the site, the transition from public road to layout and any gates or unfinished sections. Flag access questions for independent review.",
      ],
      [
        "Test the building idea",
        "Brief an architect on orientation, access, room needs and outdoor space. Have the appropriate professionals check land use and permissions before relying on a sketch.",
      ],
    ],
    note: "Stand at each corner and photograph the others with permission. Label the direction and date while the visit is fresh.",
    services: ["due-diligence", "legal-opinion", "construction-and-development"],
    article: "walking-an-open-plot",
  },
  {
    slug: "agricultural-lands",
    name: "Agricultural Lands",
    image: "fields",
    detail: "paddy",
    examples: "Cultivated parcels, orchards and rural land",
    summary:
      "Understand the land through the seasons. Access, water, soil and the practical demands of tending a parcel deserve a closer look.",
    checks: [
      [
        "Seasonal access",
        "Trace the route with someone familiar with the area. Ask how the last stretch changes in the monsoon and where equipment can enter.",
      ],
      [
        "What the land supports",
        "Record existing crops, irrigation and visible drainage. Bring in an agricultural specialist for soil, water and cultivation questions.",
      ],
      [
        "Boundaries and intended use",
        "Keep survey details and intended use together. An independent legal professional and surveyor can identify the checks that apply to the particular land and buyer.",
      ],
    ],
    note: "Ask to see the water source and note the season of your visit. A single visit cannot establish year-round supply.",
    services: ["property-advisory", "due-diligence", "legal-opinion"],
    article: "walking-an-open-plot",
  },
  {
    slug: "farmhouses",
    name: "Farmhouses",
    image: "farm",
    detail: "garden",
    examples: "Country homes, weekend retreats and garden properties",
    summary:
      "A weekend home is also a place that needs care between visits. Consider the journey, the garden and how the house will run when it is empty.",
    checks: [
      [
        "The door-to-door journey",
        "Drive the full route from home at your usual departure time. Check the final road, night-time visibility and access for visitors.",
      ],
      [
        "Building and land together",
        "Walk the boundary and the building separately. Note extensions, outbuildings and shared access, then ask qualified professionals to review both sets of records.",
      ],
      [
        "Care between visits",
        "List the arrangements for water, power, waste, landscaping and security. Discuss what can be maintained locally and how often someone needs to visit.",
      ],
    ],
    note: "Run through a typical arrival after three weeks away. Who opens the gate, restores services and checks the house?",
    services: ["property-advisory", "due-diligence", "solar-solutions"],
    article: "second-site-visit",
  },
];

export const propertyUrl = (slug: string) => `/properties/${slug}/`;
