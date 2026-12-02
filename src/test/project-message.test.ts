import { describe, expect, it } from "vitest";
import { buildProjectMessage, emptyAnswers, validStep, whatsappUrl } from "@/lib/project-message";
describe("project message", () => {
  it("builds a wa.me link with the Brazilian number", () => {
    expect(whatsappUrl("5511939467060", "Oi")).toBe("https://wa.me/5511939467060?text=Oi");
  });
  it("requires a segment before continuing", () => {
    expect(validStep(0, emptyAnswers)).toBe(false);
    expect(validStep(0, { ...emptyAnswers, segment: "Gastronomia" })).toBe(true);
  });
  it("includes answers in the message", () => {
    expect(buildProjectMessage({ ...emptyAnswers, segment: "Educação", company: "Escola X" })).toContain("Empresa: Escola X");
  });
});
