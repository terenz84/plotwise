import { describe, expect, it } from "vitest";
import { createPlanResponse } from "./plan-endpoint";

describe("createPlanResponse", () => {
  it("only accepts POST requests", () => {
    expect(createPlanResponse("GET", undefined)).toEqual({
      status: 405,
      body: { error: "Metodo non consentito." },
    });
  });

  it("returns a useful validation error for invalid plans", () => {
    expect(
      createPlanResponse("POST", {
        widthCm: 180,
        lengthCm: 100,
        cropIds: ["zucchina", "pomodoro"],
      }),
    ).toMatchObject({ status: 400, body: { error: expect.stringContaining("1.70 m") } });
  });
});
