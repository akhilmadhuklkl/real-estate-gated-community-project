import { project } from "./project-content";

const security = project.amenities.find((amenity) =>
  amenity.id.includes("smart-security"),
);

export const communityContent = {
  architect: project.project.architect ?? "Architect confirmation pending",
  principles: [
    {
      number: "01",
      label: "Nature",
      title: "Green through the seasons",
      description:
        "The fictional concept uses planted shared spaces to give the community a landscape-led character.",
    },
    {
      number: "02",
      label: "Architecture",
      title: "Air, light and shade",
      description:
        "Concept imagery explores daylight, shade, and a visual connection between homes and gardens.",
    },
    {
      number: "03",
      label: "Designers",
      title: project.project.architect ?? "Design team confirmation pending",
      description:
        "A made-up digital concept team is used to demonstrate how design attribution could appear.",
    },
  ],
  sharedLife: project.amenities.filter(
    (amenity) => amenity.id !== "amenity-smart-security",
  ),
  security,
};
