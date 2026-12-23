import { project } from "@/lib/project-content";

const presentation = {
  "amenity-garden-pavilion": {
    number: "01",
    group: "Nature",
    shortDescription:
      "A shared place for growing, gathering and reconnecting with the landscape.",
  },
  "amenity-walking-loop": {
    number: "02",
    group: "Landscape",
    shortDescription:
      "A fictional landscaped walking route connecting homes and shared spaces.",
  },
  "amenity-wellness-lawn": {
    number: "03",
    group: "Community",
    shortDescription:
      "A shared clubhouse reference for neighbourhood gatherings and resident life.",
  },
  "amenity-play-grove": {
    number: "04",
    group: "Play",
    shortDescription:
      "A dedicated play-area reference designed around younger residents.",
  },
  "amenity-guest-parking": {
    number: "05",
    group: "Wellbeing",
    shortDescription:
      "A health-club reference for movement and everyday wellbeing close to home.",
  },
  "amenity-smart-security": {
    number: "06",
    group: "Security",
    shortDescription:
      "A fictional concept for layered entry and community safety.",
  },
} as const;

export const amenities = project.amenities.map((amenity) => ({
  ...amenity,
  ...presentation[amenity.id as keyof typeof presentation],
}));

export const amenityImages = [
  {
    src: "/media/thalivoryn-grove/community.png",
    alt: "Original concept illustration of a planted shared garden",
    label: "Landscape reference",
  },
  {
    src: "/media/thalivoryn-grove/hero.png",
    alt: "Original fictional artwork of a villa community",
    label: "Community reference",
  },
  {
    src: "/media/thalivoryn-grove/villa.png",
    alt: "Original fictional artwork of a villa exterior",
    label: "Arrival reference",
  },
] as const;
