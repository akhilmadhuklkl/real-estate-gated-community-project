import { afterEach, describe, expect, it } from "vitest";

import { getApprovedContactDirectory } from "./contact-directory";

describe("approved contact directory", () => {
  afterEach(() => {
    delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    delete process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE;
  });

  it("keeps the fictional contact channel unavailable", () => {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "+1 555 0100";
    const result = getApprovedContactDirectory(["whatsapp"]);

    expect(result.cards).toEqual([]);
    expect(result.unavailableChannels).toEqual(["whatsapp"]);
  });

  it("withholds unapproved call and email cards", () => {
    const result = getApprovedContactDirectory(["call", "email"]);

    expect(result.cards).toEqual([]);
    expect(result.unavailableChannels).toEqual(["call", "email"]);
  });

  it("fails closed when the approved destination is not configured", () => {
    const result = getApprovedContactDirectory(["whatsapp"]);

    expect(result.cards).toEqual([]);
    expect(result.unavailableChannels).toEqual(["whatsapp"]);
  });
});
