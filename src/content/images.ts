export const illustrations = {
  boulevard: "A tree-lined Hyderabad boulevard at dusk, with offices and homes facing the street",
  apartments: "Apartment balconies seen through a canopy of leaves",
  villa: "A contemporary stone house opening onto a landscaped garden",
  office: "Glass and stone façades of a contemporary office building",
  plots: "Aerial view of a plotted layout with roads and open spaces",
  fields: "Cultivated fields in the Deccan landscape",
  farm: "A tiled-roof farmhouse surrounded by trees",
  interiors: "Sunlit living space with natural timber and stone finishes",
  solar: "Solar panels on a residential roof",
  plans: "Architectural model and drawings laid out on a desk",
  advisory: "Two people comparing notes over architectural plans",
  living: "Daylight falling across a living room facing a garden",
  retail: "A shaded shopfront with a wide pavement and flowering trees",
  workspace: "An open office overlooking Hyderabad’s rocky skyline",
  garden: "A farmhouse verandah beneath a mango tree",
  parcel: "An open plot edged by a road in a green landscape",
  paddy: "Irrigated fields between rocky hills",
  array: "A rooftop solar array overlooking low-rise buildings",
} as const;

export type Artwork = keyof typeof illustrations;
