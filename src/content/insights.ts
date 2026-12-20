import type { Artwork } from "./images";

type Section = {
  heading: string;
  paragraphs: string[];
};

export interface Article {
  slug: string;
  title: string;
  topic: string;
  image: Artwork;
  deck: string;
  opening: string;
  sections: Section[];
  prompt: string;
  related: string;
}

export const articles: Article[] = [
  {
    slug: "second-site-visit",
    title: "What to notice on a second visit",
    topic: "Buying a home",
    image: "villa",
    deck: "An evening walk, a tape measure and a few minutes of quiet can tell you more than a second guided tour.",
    opening:
      "A first visit tends to follow the rooms in the order your host chooses. On the second, try following the order of your day. Start where you would arrive carrying two bags of groceries and finish where you would turn off the lights.",
    sections: [
      {
        heading: "Arrive at a different hour",
        paragraphs: [
          "If the first visit was on a quiet Sunday, return on a working evening. In Hyderabad, two homes that look equally convenient on a map may involve very different turns, service roads and walks from a bus stop.",
          "Start the clock at a familiar landmark. Stop it at the front door, after parking, security and the lift. Record the time and the route. That gives you a useful comparison when you visit the next place.",
        ],
      },
      {
        heading: "Put a familiar object in each room",
        paragraphs: [
          "Take the measurements of your largest piece of furniture. A bed can fit comfortably between two walls and still block the wardrobe when its doors open. In the dining area, leave room for someone to pull a chair out while another person walks past.",
          "Check where sockets, switches and windows fall against your plan. If you are touring a furnished sample home, ask which details carry over to the actual unit.",
        ],
      },
      {
        heading: "Spend a minute in silence",
        paragraphs: [
          "Stand in the room where you expect to work or sleep. Listen with the windows open and closed. Look towards neighbouring balconies, the lift shaft and any nearby construction. These ordinary details can be hard to recall after a day of visits.",
          "Before leaving, make three short lists. Record what you saw, what someone told you and what still needs checking. Give each open question a person to ask on the next call.",
        ],
      },
    ],
    prompt: "Which part of your daily routine would be easier here, and which would take more effort?",
    related: "property-advisory",
  },
  {
    slug: "walking-an-open-plot",
    title: "A plot begins at the road",
    topic: "Land & location",
    image: "plots",
    deck: "A field guide to walking an open plot, from the approach road to the last boundary marker.",
    opening:
      "The straight lines of a layout drawing can make every site in a row look much the same. On the ground, a bend in the road, a low corner or the position of a neighbouring wall can give each plot a different character.",
    sections: [
      {
        heading: "Start before the entrance",
        paragraphs: [
          "With permission to visit, trace the route you took from the main road. Note narrow turns, unfinished stretches and gates. If you hope to build, consider how a delivery vehicle would make the same journey.",
          "Keep what you observed separate from what you have been told about future roads. Ask an independent professional to check the basis of access for this particular site.",
        ],
      },
      {
        heading: "Orient the drawing",
        paragraphs: [
          "Ask for the plot reference, the date of the layout drawing and the direction of north. Turn the plan to match the road in front of you. Find the adjacent plot numbers and mark features you can identify with confidence.",
          "Walk the accessible edges with your host. A wall, fence or row of stones is a useful point of reference. A survey professional can check how it relates to the recorded boundary.",
        ],
      },
      {
        heading: "Read changes in level",
        paragraphs: [
          "Look from the road towards the rear of the site. Note whether the ground rises, falls or dips. Ask where rainwater goes and what the approach is like during heavy rain.",
          "Sketch your intended entry, open space and building position on a separate copy of the plan. Keep the sketch for a discussion with an architect and have the relevant professionals review the records and intended use.",
        ],
      },
    ],
    prompt: "Can you match the approach, four corners and neighbouring plots to the drawing you were given?",
    related: "due-diligence",
  },
  {
    slug: "furniture-on-a-floor-plan",
    title: "Give the furniture a place on the plan",
    topic: "Interiors",
    image: "interiors",
    deck: "A small paper exercise to test circulation, storage and privacy before you settle on a layout.",
    opening:
      "A clean floor plan has a persuasive calm. Then a dining chair slides back, the front door swings open and someone tries to carry a laundry basket through the same space. A few paper cut-outs can bring that movement into the drawing.",
    sections: [
      {
        heading: "Make a kit of familiar pieces",
        paragraphs: [
          "Ask for a dimensioned plan. Check the scale against a marked wall length before measuring from a printout. Measure the furniture you actually intend to keep, including arms, handles and projecting tops.",
          "Draw the pieces on paper at the same scale and cut them out. Label each one. Add a second outline for anything that changes size in use, such as a sofa bed or an extending table.",
        ],
      },
      {
        heading: "Draw a day through the rooms",
        paragraphs: [
          "Trace a line from the entrance to the kitchen with groceries, then from the washing machine to the drying area. Do the same for a guest walking from the living room to a washroom.",
          "Where the lines meet furniture, move one piece at a time. Notice when fixing a pinch point creates another, especially at bedroom doors and around the dining table.",
        ],
      },
      {
        heading: "Check the vertical surfaces",
        paragraphs: [
          "A plan alone cannot tell you whether the wardrobe will cover a switch or a desk will sit above the window sill. Mark these as questions for a site visit.",
          "Photograph the two arrangements you like best. Give both to your designer with a note about what each one solves. This can be a more useful starting point than a folder of finished-room photographs.",
        ],
      },
    ],
    prompt: "Can two people use the busiest part of the room at the same time?",
    related: "interior-design",
  },
  {
    slug: "owner-visit-notes",
    title: "A useful first note for a buyer",
    topic: "Selling",
    image: "apartments",
    deck: "Help a prospective buyer understand the property while keeping personal information out of circulation.",
    opening:
      "A buyer deciding whether to travel across the city for a viewing needs a brief description they can trust. A clear first note can fit on one page, with the records for a later review kept separately.",
    sections: [
      {
        heading: "Describe the property in ordinary language",
        paragraphs: [
          "Start with the type of property, broad locality and how the space is arranged. Say which floor the home occupies or which side of a plot meets the road, if known. Use the area unit shown in your records and explain what that area describes.",
          "When a detail is uncertain, leave it for follow-up. Avoid guessing at approvals, room sizes, travel times or what a buyer could build.",
        ],
      },
      {
        heading: "Plan a short viewing sequence",
        paragraphs: [
          "Arrange photographs in the order someone would walk through the space. A view from the entrance followed by the main rooms and the outlook helps a visitor understand how they connect.",
          "Check each frame for family photographs, number plates, paperwork and reflections. Obtain permission before sharing images of an occupied property.",
        ],
      },
      {
        heading: "Keep a separate private file",
        paragraphs: [
          "A public description can give a general location and viewing window. Keep access instructions, identity records and private ownership papers out of that note.",
          "Decide who will handle questions and how to agree a viewing time. Use an appropriate private channel for any later document review with the relevant professionals.",
        ],
      },
    ],
    prompt: "Can someone decide whether a visit is worthwhile without seeing a single private document?",
    related: "registration-assistance",
  },
  {
    slug: "from-pavement-to-shopfront",
    title: "From pavement to shopfront",
    topic: "Commercial",
    image: "retail",
    deck: "How to observe a commercial frontage from the point of view of a first-time customer.",
    opening:
      "A busy junction can look promising from a passing car. Standing outside the proposed shop raises a more useful question. How does someone on the other side of that junction actually reach the door?",
    sections: [
      {
        heading: "Approach it three ways",
        paragraphs: [
          "Walk from the nearest place a customer might park, from a drop-off point and from a public transport stop. On each route, note the first point where you can see the entrance.",
          "Look at pedestrian crossings, steps, shade and places where the path narrows. Consider the experience of someone arriving with a child or using a mobility aid.",
        ],
      },
      {
        heading: "Observe a trading hour",
        paragraphs: [
          "Choose a short interval during a likely busy period. Count people who pass directly in front of the unit and, separately, those who turn into the building. Avoid collecting anyone’s identifying details.",
          "Repeat the exercise at a quieter time. Treat the results as two observations with a date and time attached. They cannot predict sales.",
        ],
      },
      {
        heading: "Walk the service route",
        paragraphs: [
          "Now imagine receiving a delivery while customers are inside. Identify loading areas, storage access and shared corridors. Ask the building manager how deliveries and signage are handled.",
          "Write down the changes your business would need. Discuss proposed use, permissions and physical alterations with the relevant specialists before making a commitment.",
        ],
      },
    ],
    prompt: "What would a new visitor see, where would they turn and how would they recognise the entrance?",
    related: "property-advisory",
  },
  {
    slug: "a-rooftop-solar-brief",
    title: "Before the solar site visit",
    topic: "Building services",
    image: "solar",
    deck: "How to prepare a brief that helps a specialist understand the building, the roof and its everyday use.",
    opening:
      "Two homes with a similar roof area can have very different routines. In one, everyone leaves for work in the morning. In the other, appliances and work equipment run through the day. A useful solar conversation starts with that difference.",
    sections: [
      {
        heading: "Describe the hours of use",
        paragraphs: [
          "Make a simple list of what tends to run in the morning, afternoon and evening. Include equipment that operates on a timer and changes you have already planned, such as a new home office.",
          "Ask the provider which consumption records they will need. Use a verified private channel if records are requested and keep account identifiers out of public enquiries.",
        ],
      },
      {
        heading: "Explain how the roof is shared",
        paragraphs: [
          "Use an existing drawing or information from the building manager to describe tanks, access routes, common areas and planned work. Leave the physical inspection and measurements to the appointed professionals.",
          "For a shared building, find out who can arrange access and who needs to participate in the discussion. Include them when scheduling the assessment.",
        ],
      },
      {
        heading: "Ask what the estimate assumes",
        paragraphs: [
          "When you receive a proposal, ask which observations and assumptions informed the layout. Find out what the provider still needs to verify and who is responsible for each part of the installation.",
          "Request a written account of maintenance access, service arrangements and exclusions. These details make proposals easier to compare on the same terms.",
        ],
      },
    ],
    prompt: "What changes to the building or the household’s routine should the specialist know about?",
    related: "solar-solutions",
  },
];

export const articleUrl = (slug: string) => `/insights/${slug}/`;

export function minutes(article: Article) {
  const words = [
    article.deck,
    article.opening,
    ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    article.prompt,
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.ceil(words / 200);
}
