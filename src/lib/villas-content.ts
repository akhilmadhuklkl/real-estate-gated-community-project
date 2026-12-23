import { project } from "./project-content";

export type VillaCatalogueItem = {
  id: string;
  name: string;
  totalAreaSqFt: number;
  levels: number;
  floorAreas: { floor: string; area: number }[];
  bedrooms: number | null;
  bathrooms: number | null;
  availability: string;
  approvalState: string;
  publicationNote: string;
  image: string;
  imageAlt: string;
};

export const MAX_COMPARISON_VILLAS = 3;

export type VillaComparisonRow = {
  id: string;
  label: string;
  values: string[];
};

export const villaCatalogue: VillaCatalogueItem[] = project.villaTypes.map(
  (villa) => ({
    id: villa.id,
    name: villa.name,
    totalAreaSqFt: villa.totalAreaSqFt,
    levels: villa.floorAreasSqFt.length,
    floorAreas: villa.floorAreasSqFt,
    bedrooms: villa.bedrooms,
    bathrooms: villa.bathrooms,
    availability: villa.availability,
    approvalState: villa.approvalState,
    publicationNote: villa.publicationNote,
    image: "/media/thalivoryn-grove/villa.png",
    imageAlt:
      "Original concept artwork of a contemporary Thalivoryn Grove villa",
  }),
);

export const villaDetailMedia = [
  {
    src: "/media/thalivoryn-grove/villa.png",
    alt: "Original concept artwork of the villa exterior",
  },
  {
    src: "/media/thalivoryn-grove/hero.png",
    alt: "Original concept artwork of villas in the landscaped community",
  },
  {
    src: "/media/thalivoryn-grove/villa.png",
    alt: "Original concept artwork of the gated community entrance",
  },
];

export const villaSpecifications = project.specifications;

export function getVillaById(id: string) {
  return villaCatalogue.find((villa) => villa.id === id);
}

export function filterVillas(
  villas: VillaCatalogueItem[],
  query: string,
  area: "all" | "under-2500" | "2500-plus",
) {
  const normalizedQuery = query.trim().toLowerCase();
  return villas.filter((villa) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      villa.name.toLowerCase().includes(normalizedQuery) ||
      villa.totalAreaSqFt.toString().includes(normalizedQuery) ||
      villa.floorAreas.some((floor) =>
        floor.floor.toLowerCase().includes(normalizedQuery),
      );
    const matchesArea =
      area === "all" ||
      (area === "under-2500" && villa.totalAreaSqFt < 2500) ||
      (area === "2500-plus" && villa.totalAreaSqFt >= 2500);
    return matchesQuery && matchesArea;
  });
}

function readableState(value: string) {
  if (value === "unknown") return "To confirm";
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function buildVillaComparisonRows(
  villas: VillaCatalogueItem[],
): VillaComparisonRow[] {
  return [
    {
      id: "total-area",
      label: "Total area",
      values: villas.map(
        (villa) => `${villa.totalAreaSqFt.toLocaleString("en-IN")} sq ft`,
      ),
    },
    {
      id: "levels",
      label: "Levels",
      values: villas.map((villa) => villa.levels.toString()),
    },
    {
      id: "bedrooms",
      label: "Bedrooms",
      values: villas.map((villa) => villa.bedrooms?.toString() ?? "To confirm"),
    },
    {
      id: "bathrooms",
      label: "Bathrooms",
      values: villas.map(
        (villa) => villa.bathrooms?.toString() ?? "To confirm",
      ),
    },
    {
      id: "floor-plan",
      label: "Floor-plan areas",
      values: villas.map((villa) =>
        villa.floorAreas
          .map(
            (floor) =>
              `${floor.floor}: ${floor.area.toLocaleString("en-IN")} sq ft`,
          )
          .join(" · "),
      ),
    },
    {
      id: "features",
      label: "Plan-specific features",
      values: villas.map(() => "Not supplied in the current source"),
    },
    {
      id: "availability",
      label: "Availability",
      values: villas.map((villa) => readableState(villa.availability)),
    },
    {
      id: "source-status",
      label: "Content status",
      values: villas.map((villa) => readableState(villa.approvalState)),
    },
  ];
}
