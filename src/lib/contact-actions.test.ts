import { describe, expect, it } from "vitest";

import { getContactActions } from "./contact-actions";

describe("portfolio contact actions", () => {
  it("keeps every external contact destination disabled", () => {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "+1 555 123 4567";
    try {
      const actions = getContactActions();
      expect(actions.office.email).toBeNull();
      expect(actions.office.phones).toEqual([]);
      expect(actions.whatsapp).toEqual({ enabled: false, href: null });
      expect(actions.brochure.href).toBe("/portfolio");
      expect(actions.brochure.downloadName).toBeUndefined();
    } finally {
      delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    }
  });
});
