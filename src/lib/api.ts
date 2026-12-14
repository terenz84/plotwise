import type { Crop, PlantingPlan } from "../types";

type PlanInput = {
  widthCm: number;
  lengthCm: number;
  cropIds: string[];
};

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  if (!response.headers.get("content-type")?.includes("json")) {
    throw new Error("Il servizio non espone l'API JSON ASP.NET Core.");
  }
  const result: unknown = await response.json();
  if (!response.ok) {
    const message = result && typeof result === "object" &&
      "error" in result && typeof result.error === "string"
      ? result.error
      : "Errore imprevisto.";
    throw new Error(message);
  }
  return result as T;
}

export function getCrops(): Promise<Crop[]> {
  return requestJson<Crop[]>("/api/crops");
}

export function getExamplePlan(): Promise<PlantingPlan> {
  return requestJson<PlantingPlan>("/api/plans/example");
}

export function createPlan(input: PlanInput): Promise<PlantingPlan> {
  return requestJson<PlantingPlan>("/api/plans", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}
