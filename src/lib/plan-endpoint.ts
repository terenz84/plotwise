import { createPlan, type PlanInput, type PlantingPlan } from "./plan";

type PlanResponse = PlantingPlan | { error: string };

function isPlanInput(body: unknown): body is PlanInput {
  if (!body || typeof body !== "object") return false;
  const input = body as Record<string, unknown>;
  return (
    typeof input.widthCm === "number" &&
    typeof input.lengthCm === "number" &&
    Array.isArray(input.cropIds) &&
    input.cropIds.every((id) => typeof id === "string")
  );
}

export function createPlanResponse(
  method: string | undefined,
  body: unknown,
): { status: number; body: PlanResponse } {
  if (method !== "POST") {
    return { status: 405, body: { error: "Metodo non consentito." } };
  }
  if (!isPlanInput(body)) {
    return { status: 400, body: { error: "Richiesta non valida." } };
  }

  try {
    return { status: 200, body: createPlan(body) };
  } catch (error) {
    if (error instanceof Error) {
      return { status: 400, body: { error: error.message } };
    }
    return { status: 500, body: { error: "Impossibile creare il piano." } };
  }
}
