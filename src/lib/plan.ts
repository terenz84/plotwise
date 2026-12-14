import { crops } from "../data/crops";

export type PlanInput = {
  widthCm: number;
  lengthCm: number;
  cropIds: string[];
};

export type PlantingRow = {
  cropId: string;
  cropName: string;
  emoji: string;
  color: string;
  spacingCm: number;
  rowSpacingCm: number;
  plants: number;
  yCm: number;
};

export type PlantingPlan = {
  widthCm: number;
  lengthCm: number;
  areaM2: number;
  rows: PlantingRow[];
  totalPlants: number;
};

export function createPlan(input: PlanInput): PlantingPlan {
  const { widthCm, lengthCm, cropIds } = input;
  if (!Number.isFinite(widthCm) || widthCm < 30 || widthCm > 2000) {
    throw new Error("La larghezza deve essere compresa tra 0,3 e 20 metri.");
  }
  if (!Number.isFinite(lengthCm) || lengthCm < 30 || lengthCm > 2000) {
    throw new Error("La lunghezza deve essere compresa tra 0,3 e 20 metri.");
  }
  if (!Array.isArray(cropIds) || cropIds.length === 0 || cropIds.length > 8) {
    throw new Error("Scegli da 1 a 8 colture per creare il piano.");
  }
  if (new Set(cropIds).size !== cropIds.length) {
    throw new Error("La selezione contiene colture duplicate.");
  }

  const selected = cropIds.map((id) => crops.find((crop) => crop.id === id));
  if (selected.some((crop) => !crop)) {
    throw new Error("Una o più colture selezionate non sono disponibili.");
  }

  const totalRowSpace = selected.reduce(
    (total, crop) => total + crop!.rowSpacingCm,
    0,
  );
  if (totalRowSpace > lengthCm) {
    throw new Error(
      `Servono almeno ${(totalRowSpace / 100).toFixed(2)} m di lunghezza per queste colture. Aumenta lo spazio o scegli meno varietà.`,
    );
  }

  let yCm = 0;
  const rows = selected.map((crop) => {
    const row = {
      cropId: crop!.id,
      cropName: crop!.name,
      emoji: crop!.emoji,
      color: crop!.color,
      spacingCm: crop!.spacingCm,
      rowSpacingCm: crop!.rowSpacingCm,
      plants: Math.floor(widthCm / crop!.spacingCm),
      yCm: yCm + crop!.rowSpacingCm / 2,
    };
    yCm += crop!.rowSpacingCm;
    return row;
  });

  return {
    widthCm,
    lengthCm,
    areaM2: (widthCm * lengthCm) / 10_000,
    rows,
    totalPlants: rows.reduce((total, row) => total + row.plants, 0),
  };
}
