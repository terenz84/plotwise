import { afterEach, describe, expect, it, vi } from "vitest";
import { demoCrops, demoPlan, loadPlannerPreview } from "../data/preview";
import { createPlan, getCrops, getExamplePlan } from "./api";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("API client", () => {
  it("loads the crop catalog from the backend", async () => {
    const crops = [{ id: "lattuga", name: "Lattuga" }];
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      new Response(JSON.stringify(crops), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    ));

    await expect(getCrops()).resolves.toEqual(crops);
    expect(fetch).toHaveBeenCalledWith("/api/crops", undefined);
  });

  it("loads the example plan from the backend", async () => {
    const plan = { widthCm: 180, lengthCm: 150, areaM2: 2.7, rows: [], totalPlants: 0 };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      new Response(JSON.stringify(plan), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    ));

    await expect(getExamplePlan()).resolves.toEqual(plan);
    expect(fetch).toHaveBeenCalledWith("/api/plans/example", undefined);
  });

  it("sends plan requests to the backend and surfaces validation errors", async () => {
    const input = { widthCm: 180, lengthCm: 100, cropIds: ["zucchina", "pomodoro"] };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ error: "Servono almeno 1.70 m." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }),
    ));

    await expect(createPlan(input)).rejects.toThrow("Servono almeno 1.70 m.");
    expect(fetch).toHaveBeenCalledWith("/api/plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  });

  it("keeps the crop picker and sample plan visible when the .NET API is unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      new Response("<!doctype html>", {
        status: 200,
        headers: { "Content-Type": "text/html" },
      }),
    ));

    const preview = await loadPlannerPreview();

    expect(preview.apiAvailable).toBe(false);
    expect(preview.crops).toEqual(demoCrops);
    expect(preview.plan).toEqual(demoPlan);
    expect(preview.error).toContain("Anteprima dimostrativa");
  });
});
