import { describe, expect, it } from "vitest";
import { createPlan } from "./plan";

describe("createPlan", () => {
  it("creates planting rows with counts based on width and crop spacing", () => {
    const plan = createPlan({
      widthCm: 180,
      lengthCm: 150,
      cropIds: ["pomodoro", "lattuga", "basilico"],
    });

    expect(plan.areaM2).toBe(2.7);
    expect(plan.rows.map((row) => row.plants)).toEqual([4, 7, 7]);
    expect(plan.totalPlants).toBe(18);
  });

  it("rejects a plan when the selected rows need more length than available", () => {
    expect(() =>
      createPlan({ widthCm: 180, lengthCm: 100, cropIds: ["zucchina", "pomodoro"] }),
    ).toThrow(/Servono almeno 1.70 m/);
  });

  it("rejects unknown crops and invalid dimensions", () => {
    expect(() =>
      createPlan({ widthCm: 180, lengthCm: 150, cropIds: ["non-esiste"] }),
    ).toThrow(/non sono disponibili/);
    expect(() =>
      createPlan({ widthCm: 20, lengthCm: 150, cropIds: ["lattuga"] }),
    ).toThrow(/larghezza/);
  });
});
