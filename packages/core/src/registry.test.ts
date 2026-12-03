import { describe, it, expect } from "vitest";
import { Registry, MODULES } from "./index";

describe("Registry", () => {
  it("enregistre et retrouve un élément", () => {
    const r = new Registry<{ id: string }>("test");
    r.register({ id: "a" });
    expect(r.get("a")).toEqual({ id: "a" });
    expect(r.has("a")).toBe(true);
    expect(r.list()).toHaveLength(1);
  });
  it("refuse un doublon", () => {
    const r = new Registry<{ id: string }>("carte");
    r.register({ id: "a" });
    expect(() => r.register({ id: "a" })).toThrow(/déjà enregistré/);
  });
  it("renvoie undefined pour un id inconnu", () => {
    expect(new Registry<{ id: string }>("x").get("nope")).toBeUndefined();
  });
});

describe("MODULES", () => {
  it("couvre les 9 modules avec des ids uniques", () => {
    expect(MODULES).toHaveLength(9);
    expect(new Set(MODULES.map((m) => m.id)).size).toBe(9);
  });
});
