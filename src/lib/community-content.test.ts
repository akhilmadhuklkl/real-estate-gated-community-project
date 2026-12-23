import { describe, expect, it } from "vitest";

import { communityContent } from "./community-content";

describe("community content", () => {
  it("binds community claims to fictional portfolio data", () => {
    expect(communityContent.architect).toBe("Original digital concept");
    expect(communityContent.sharedLife).toHaveLength(5);
    expect(communityContent.security?.deliveryState).toBe("concept");
  });
});
