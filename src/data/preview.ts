import { getCrops, getExamplePlan } from "../lib/api";
import type { Crop, PlantingPlan } from "../types";

export type CropOption = Pick<Crop, "id" | "name" | "emoji">;

export const demoCrops: CropOption[] = [
  { id: "pomodoro", name: "Pomodoro", emoji: "🍅" },
  { id: "zucchina", name: "Zucchina", emoji: "🥒" },
  { id: "lattuga", name: "Lattuga", emoji: "🥬" },
  { id: "carota", name: "Carota", emoji: "🥕" },
  { id: "fragola", name: "Fragola", emoji: "🍓" },
  { id: "basilico", name: "Basilico", emoji: "🌿" },
  { id: "peperone", name: "Peperone", emoji: "🫑" },
  { id: "piselli", name: "Piselli", emoji: "🫛" },
];

export const demoPlan: PlantingPlan = {
  widthCm: 180,
  lengthCm: 150,
  areaM2: 2.7,
  rows: [
    { cropId: "pomodoro", cropName: "Pomodoro", emoji: "🍅", color: "#e87853", spacingCm: 45, rowSpacingCm: 70, plants: 4, yCm: 35 },
    { cropId: "lattuga", cropName: "Lattuga", emoji: "🥬", color: "#a7bd79", spacingCm: 25, rowSpacingCm: 30, plants: 7, yCm: 85 },
    { cropId: "basilico", cropName: "Basilico", emoji: "🌿", color: "#8aa789", spacingCm: 25, rowSpacingCm: 30, plants: 7, yCm: 115 },
  ],
  totalPlants: 18,
};

export type PlannerPreview = {
  crops: CropOption[];
  plan: PlantingPlan;
  apiAvailable: boolean;
  error?: string;
};

export async function loadPlannerPreview(): Promise<PlannerPreview> {
  try {
    const [crops, plan] = await Promise.all([getCrops(), getExamplePlan()]);
    return { crops, plan, apiAvailable: true };
  } catch (cause) {
    const detail = cause instanceof Error ? ` ${cause.message}` : "";
    return {
      crops: demoCrops,
      plan: demoPlan,
      apiAvailable: false,
      error: `Anteprima dimostrativa: l'API .NET non è raggiungibile. Avvia l'app con Docker Compose per generare il tuo piano.${detail}`,
    };
  }
}
