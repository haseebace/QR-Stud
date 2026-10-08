import { describe, expect, it } from "vitest";
import { serializeVCard } from "../lib/vcard/serialize";

describe("serializeVCard", () => {
  it("writes a standards-shaped vCard and escapes structured values", () => {
    const value = serializeVCard({
      firstName: "Ada",
      lastName: "Lovelace, Jr.",
      organization: "Analytical; Engines",
      phone: "+44 20 0000 0000",
      email: "ada@example.com",
      website: "https://example.com/a,b",
    });
    expect(value).toContain("BEGIN:VCARD\r\nVERSION:3.0");
    expect(value).toContain("N:Lovelace\\, Jr.;Ada;;;");
    expect(value).toContain("ORG:Analytical\\; Engines");
    expect(value).toContain("URL:https://example.com/a\\,b");
    expect(value.endsWith("END:VCARD\r\n")).toBe(true);
  });

  it("omits optional empty fields and uses a safe fallback display name", () => {
    const value = serializeVCard({ firstName: "", lastName: "", organization: "", phone: "", email: "", website: "" });
    expect(value).toContain("FN:Contact");
    expect(value).not.toContain("ORG:");
    expect(value).not.toContain("TEL;");
    expect(value).not.toContain("EMAIL:");
    expect(value).not.toContain("URL:");
  });
});
