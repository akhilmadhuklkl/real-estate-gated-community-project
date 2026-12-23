import projectContent from "../../content/data/thalivoryn-grove.json";
import { z } from "zod";

const channelSchema = z.object({
  type: z.enum(["email", "mobile", "phone", "website"]),
  value: z.string().min(1),
});

const contactSchema = z.object({
  id: z.string(),
  region: z.string(),
  organization: z.string(),
  address: z.string().nullable(),
  channels: z.array(channelSchema),
  approvalState: z.string(),
  publicationNote: z.string(),
});

const contentSchema = z.object({
  contacts: z.array(contactSchema),
  documents: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      approvalState: z.string(),
      publicationNote: z.string(),
    }),
  ),
});

const content = contentSchema.parse(projectContent);
function requireContent<T>(value: T | undefined): T {
  if (!value) throw new Error("Portfolio contact content is incomplete.");
  return value;
}

const portfolioContact = requireContent(
  content.contacts.find((contact) => contact.id === "contact-portfolio"),
);
const caseStudy = requireContent(
  content.documents.find(
    (document) => document.id === "document-thalivoryn-concept",
  ),
);

export type ContactActions = {
  brochure: { title: string; href: string; downloadName: string | undefined };
  office: {
    organization: string;
    region: string;
    address: string | null;
    email: { label: string; href: string } | null;
    phones: { label: string; href: string }[];
  };
  whatsapp: { enabled: boolean; href: string | null };
  verificationNote: string;
};

export function getContactActions(): ContactActions {
  return {
    brochure: {
      title: caseStudy.title,
      href: "/portfolio",
      downloadName: undefined,
    },
    office: {
      organization: portfolioContact.organization,
      region: portfolioContact.region,
      address: portfolioContact.address,
      email: null,
      phones: [],
    },
    whatsapp: { enabled: false as const, href: null },
    verificationNote:
      "This is a fictional portfolio demonstration. Contact actions are disabled or use non-deliverable example details.",
  };
}
